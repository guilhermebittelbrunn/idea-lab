#!/usr/bin/env node
// Brings skills, the strategist agent, rules, the kickoff generator and the core docs the stages read
// from a checkout of the core (next-boilerplate main). Copies over what came from the core and never
// deletes a file that only exists here.
//
// Usage: node scripts/sync-skills.mjs [path-to-core-checkout]
// Default path: ~/.worktrees/next-boilerplate-main

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_CORE = join(homedir(), ".worktrees", "next-boilerplate-main");

const SKILLS = [
    "market-research",
    "seo-audit",
    "ai-seo",
    "copywriting",
    "frontend-design",
    "ui-ux-pro-max",
    "brainstorming",
    "caveman",
];
const SKILL_PREFIXES = ["founder-"];
const AGENTS = ["estrategista-produto.md"];
const RULES = ["git-commits.md", "code-comments.md", "writing-skills.md"];
const DIRECTORIES = [join("scripts", "kickoff")];
const CORE_DOCS = ["ARCHITECTURE.md", "DESIGN.md", "PAYMENTS.md"];
const CORE_DOCS_TARGET = join("core", "docs");

async function exists(path) {
    try {
        await stat(path);
        return true;
    } catch {
        return false;
    }
}

async function listFiles(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(
        entries.map((entry) => {
            const full = join(dir, entry.name);
            return entry.isDirectory() ? listFiles(full) : [full];
        })
    );
    return nested.flat();
}

async function hash(path) {
    if (!(await exists(path))) {
        return null;
    }
    return createHash("sha256")
        .update(await readFile(path))
        .digest("hex");
}

// Copies every file under `source` to `target`, reporting each one created or updated.
async function syncTree(source, target, changes) {
    const isDirectory = (await stat(source)).isDirectory();
    const files = isDirectory ? await listFiles(source) : [source];
    for (const file of files) {
        const destination = isDirectory
            ? join(target, relative(source, file))
            : target;
        const before = await hash(destination);
        const after = await hash(file);
        if (before === after) {
            continue;
        }
        await mkdir(dirname(destination), { recursive: true });
        await cp(file, destination, { preserveTimestamps: true });
        changes.push(
            `${before === null ? "created" : "updated"} ${relative(REPO_ROOT, destination)}`
        );
    }
}

// The stages cite the core docs by section, so the copy says which commit it came from.
async function recordCoreCommit(core, changes) {
    let commit;
    try {
        commit = execFileSync("git", ["-C", core, "rev-parse", "HEAD"], {
            encoding: "utf8",
            stdio: ["ignore", "pipe", "ignore"],
        }).trim();
    } catch {
        return;
    }
    const target = join(REPO_ROOT, "core", "COMMIT");
    const line = `${commit}\n`;
    const before = (await exists(target)) ? await readFile(target, "utf8") : null;
    if (before === line) {
        return;
    }
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, line);
    changes.push(`${before === null ? "created" : "updated"} core/COMMIT`);
}

async function resolveSkills(coreSkillsDir) {
    const available = await readdir(coreSkillsDir);
    const prefixed = available.filter((name) =>
        SKILL_PREFIXES.some((prefix) => name.startsWith(prefix))
    );
    const missing = SKILLS.filter((name) => !available.includes(name));
    return { skills: [...new Set([...prefixed, ...SKILLS])], missing };
}

async function main() {
    const core = resolve(process.argv[2] ?? DEFAULT_CORE);
    if (!(await exists(join(core, ".claude", "skills")))) {
        console.error(
            `Core checkout not found at ${core}. Create it with:\n` +
                "  git -C ~/next-boilerplate worktree add --detach ~/.worktrees/next-boilerplate-main origin/main"
        );
        process.exitCode = 1;
        return;
    }

    const changes = [];
    const { skills, missing } = await resolveSkills(
        join(core, ".claude", "skills")
    );
    const pairs = [
        ...skills
            .filter((name) => !missing.includes(name))
            .map((name) => join(".claude", "skills", name)),
        ...AGENTS.map((name) => join(".claude", "agents", name)),
        ...RULES.map((name) => join(".claude", "rules", name)),
        ...DIRECTORIES,
    ];

    for (const path of pairs) {
        const source = join(core, path);
        if (!(await exists(source))) {
            missing.push(path);
            continue;
        }
        await syncTree(source, join(REPO_ROOT, path), changes);
    }

    for (const name of CORE_DOCS) {
        const source = join(core, "docs", name);
        if (!(await exists(source))) {
            missing.push(join("docs", name));
            continue;
        }
        await syncTree(source, join(REPO_ROOT, CORE_DOCS_TARGET, name), changes);
    }
    await recordCoreCommit(core, changes);

    console.info(`Core: ${core}`);
    if (changes.length === 0) {
        console.info("Nothing changed.");
    } else {
        for (const line of changes) {
            console.info(line);
        }
        console.info(`${changes.length} file(s) changed.`);
    }
    if (missing.length > 0) {
        console.warn(`Not found in the core: ${missing.join(", ")}`);
    }
}

await main();
