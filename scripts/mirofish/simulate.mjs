#!/usr/bin/env node
// Runs one MiroFish simulation for an idea and saves the raw report next to the dossier.
//
// Usage:
//   node scripts/mirofish/simulate.mjs --idea <slug> [--rounds 10] [--timeout 220] [--resume]
//        [--url http://localhost:5001] [--lang en]
//
// Reads  ideas/<slug>/simulation/requirement.md (the question, written by /simulate) and the dossier.
// Writes ideas/<slug>/simulation/report.md and ideas/<slug>/simulation/run.json.
// Exit codes: 0 done, 1 simulation failed, 2 MiroFish unreachable, 3 bad input.

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const SEED_FILES = [
    "idea.md",
    "market.md",
    "pricing.md",
    "seo.md",
    "brand.md",
    "founder/pitch.md",
    "founder/competitors.md",
    "founder/marketing.md",
];
const POLL_SECONDS = 10;
const REPORT_CONFLICT_RETRIES = 12;

const parseArgs = (argv) => {
    const args = {
        rounds: 10,
        timeout: 220,
        resume: false,
        url: process.env.MIROFISH_URL || "http://localhost:5001",
        lang: "en",
    };
    for (let index = 0; index < argv.length; index++) {
        const flag = argv[index];
        const next = () => argv[++index];
        if (flag === "--idea") args.idea = next();
        else if (flag === "--rounds") args.rounds = Number(next());
        else if (flag === "--timeout") args.timeout = Number(next());
        else if (flag === "--url") args.url = next();
        else if (flag === "--lang") args.lang = next();
        else if (flag === "--resume") args.resume = true;
        else throw new InputError(`unknown flag: ${flag}`);
    }
    if (!args.idea) throw new InputError("missing --idea <slug>");
    if (!Number.isInteger(args.rounds) || args.rounds <= 0) {
        throw new InputError("--rounds must be a positive integer");
    }
    if (!Number.isFinite(args.timeout) || args.timeout <= 0) {
        throw new InputError("--timeout must be a positive number of minutes");
    }
    args.url = args.url.replace(/\/+$/, "");
    return args;
};

class InputError extends Error {}
class UnreachableError extends Error {}

const exists = async (path) => {
    try {
        await access(path);
        return true;
    } catch {
        return false;
    }
};

const log = (message) => {
    process.stdout.write(`[mirofish] ${message}\n`);
};

const sleep = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

const createClient = ({ url, lang }) => {
    const request = async (method, path, body) => {
        const init = { method, headers: { "Accept-Language": lang } };
        if (body instanceof FormData) {
            init.body = body;
        } else if (body !== undefined) {
            init.headers["Content-Type"] = "application/json";
            init.body = JSON.stringify(body);
        }
        let response;
        try {
            response = await fetch(`${url}${path}`, init);
        } catch (error) {
            throw new UnreachableError(`${url} did not answer (${error.cause?.code ?? error.message})`);
        }
        const text = await response.text();
        let json;
        try {
            json = JSON.parse(text);
        } catch {
            json = undefined;
        }
        if (!response.ok || json?.success === false || json === undefined) {
            const error = new Error(
                `${method} ${path} -> ${response.status}: ${json?.error ?? text.slice(0, 300)}`
            );
            error.status = response.status;
            throw error;
        }
        return json.data ?? json;
    };
    return {
        get: (path) => request("GET", path),
        post: (path, body) => request("POST", path, body ?? {}),
    };
};

const pollUntil = async ({ label, deadline, check }) => {
    while (Date.now() < deadline) {
        const outcome = await check();
        if (outcome.done) return outcome.value;
        if (outcome.progress !== undefined) log(`${label}: ${outcome.progress}`);
        await sleep(POLL_SECONDS);
    }
    throw new Error(`${label} did not finish before the timeout`);
};

const readSeed = async (ideaDir) => {
    const seed = [];
    for (const relative of SEED_FILES) {
        const path = join(ideaDir, relative);
        if (await exists(path)) {
            seed.push({ name: relative.replaceAll("/", "-"), content: await readFile(path, "utf8") });
        }
    }
    return seed;
};

const saveState = async (statePath, state) => {
    await writeFile(statePath, `${JSON.stringify(state, null, 4)}\n`);
};

const main = async () => {
    const args = parseArgs(process.argv.slice(2));
    const ideaDir = join("ideas", args.idea);
    const outDir = join(ideaDir, "simulation");
    const statePath = join(outDir, "run.json");
    const requirementPath = join(outDir, "requirement.md");

    if (!(await exists(join(ideaDir, "idea.md")))) {
        throw new InputError(`${ideaDir}/idea.md not found: run from the repository root`);
    }
    if (!(await exists(requirementPath))) {
        throw new InputError(`${requirementPath} not found: /simulate writes the question first`);
    }
    await mkdir(outDir, { recursive: true });

    const requirement = (await readFile(requirementPath, "utf8")).trim();
    const seed = await readSeed(ideaDir);
    const client = createClient(args);
    const deadline = Date.now() + args.timeout * 60 * 1000;
    const state =
        args.resume && (await exists(statePath))
            ? JSON.parse(await readFile(statePath, "utf8"))
            : { idea: args.idea, url: args.url, rounds: args.rounds, startedAt: new Date().toISOString() };

    const health = await client.get("/health");
    log(`backend ok (${health.service ?? "MiroFish"})`);

    if (!state.projectId) {
        log(`sending ${seed.length} seed files: ${seed.map((file) => file.name).join(", ")}`);
        const form = new FormData();
        for (const file of seed) {
            form.append("files", new Blob([file.content], { type: "text/markdown" }), file.name);
        }
        form.append("simulation_requirement", requirement);
        form.append("project_name", `idea-lab/${args.idea}`);
        form.append(
            "additional_context",
            "The seed is a product dossier for a small software product that does not exist yet."
        );
        const ontology = await client.post("/api/graph/ontology/generate", form);
        state.projectId = ontology.project_id;
        await saveState(statePath, state);
    }

    if (!state.graphId) {
        const build = await client.post("/api/graph/build", { project_id: state.projectId });
        await pollUntil({
            label: "graph",
            deadline,
            check: async () => {
                const task = await client.get(`/api/graph/task/${build.task_id}`);
                if (task.status === "failed") throw new Error(`graph build failed: ${task.error ?? task.message}`);
                return { done: task.status === "completed", progress: `${task.progress ?? 0}%` };
            },
        });
        const project = await client.get(`/api/graph/project/${state.projectId}`);
        state.graphId = project.graph_id;
        await saveState(statePath, state);
    }

    if (!state.simulationId) {
        const simulation = await client.post("/api/simulation/create", {
            project_id: state.projectId,
            graph_id: state.graphId,
            enable_twitter: true,
            enable_reddit: true,
        });
        state.simulationId = simulation.simulation_id;
        await saveState(statePath, state);
    }

    if (!state.prepared) {
        const prepare = await client.post("/api/simulation/prepare", { simulation_id: state.simulationId });
        if (!prepare.already_prepared) {
            await pollUntil({
                label: "agents",
                deadline,
                check: async () => {
                    const status = await client.post("/api/simulation/prepare/status", {
                        task_id: prepare.task_id,
                        simulation_id: state.simulationId,
                    });
                    if (status.status === "failed") throw new Error(`prepare failed: ${status.message}`);
                    const done = status.already_prepared || ["completed", "ready"].includes(status.status);
                    return { done, progress: `${status.progress ?? 0}%` };
                },
            });
        }
        state.prepared = true;
        await saveState(statePath, state);
    }

    if (!state.finishedRun) {
        if (!state.startedRun) {
            await client.post("/api/simulation/start", {
                simulation_id: state.simulationId,
                platform: "parallel",
                max_rounds: args.rounds,
            });
            state.startedRun = true;
            await saveState(statePath, state);
        }
        const run = await pollUntil({
            label: "simulation",
            deadline,
            check: async () => {
                const status = await client.get(`/api/simulation/${state.simulationId}/run-status`);
                if (status.runner_status === "failed") throw new Error("simulation run failed");
                const done = ["completed", "stopped"].includes(status.runner_status);
                return {
                    done,
                    value: status,
                    progress: `round ${status.current_round ?? 0}/${status.total_rounds ?? "?"}, ${status.total_actions_count ?? 0} actions`,
                };
            },
        });
        state.finishedRun = true;
        state.totalRounds = run.current_round ?? run.total_rounds;
        state.totalActions = run.total_actions_count;
        await saveState(statePath, state);
    }

    let generate;
    for (let attempt = 1; ; attempt++) {
        try {
            generate = await client.post("/api/report/generate", { simulation_id: state.simulationId });
            break;
        } catch (error) {
            if (error.status !== 409 || attempt >= REPORT_CONFLICT_RETRIES) throw error;
            log("report not ready to start yet, waiting");
            await sleep(POLL_SECONDS);
        }
    }
    if (!generate.already_generated && generate.status !== "completed") {
        await pollUntil({
            label: "report",
            deadline,
            check: async () => {
                const status = await client.post("/api/report/generate/status", {
                    task_id: generate.task_id,
                    simulation_id: state.simulationId,
                });
                if (status.status === "failed") throw new Error(`report failed: ${status.message}`);
                return { done: status.status === "completed", progress: `${status.progress ?? 0}%` };
            },
        });
    }
    const report = await client.get(`/api/report/by-simulation/${state.simulationId}`);
    state.reportId = report.report_id;
    state.finishedAt = new Date().toISOString();
    await writeFile(join(outDir, "report.md"), `${(report.markdown_content ?? "").trim()}\n`);
    await saveState(statePath, state);
    log(`done: ${join(outDir, "report.md")} (${basename(statePath)} has the ids)`);
};

main().catch((error) => {
    if (error instanceof InputError) {
        log(`input error: ${error.message}`);
        process.exit(3);
    }
    if (error instanceof UnreachableError) {
        log(`MiroFish is not running: ${error.message}`);
        log("start it with: docker compose -f tools/mirofish/docker-compose.yml up -d");
        process.exit(2);
    }
    log(`failed: ${error.message} (rerun with --resume to continue from the last step)`);
    process.exit(1);
});
