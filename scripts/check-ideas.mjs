#!/usr/bin/env node
// Checks run on every pull request. They also give the agent-board a passing check to wait for: the board only
// enables "Fazer merge" after the head commit has at least one successful check.
//
// Usage: node scripts/check-ideas.mjs

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, normalize, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = ["README.md", "CLAUDE.md", ".claude/idea-policy.md", ".claude/core-stack.md", ".claude/commands"];
const LESSON_VERDICTS = new Set(["kill", "pivot"]);
const OUTCOME_VERDICTS = new Set(["kill", "graduate"]);
const errors = [];

function walk(dir, keep) {
    if (!existsSync(dir)) {
        return [];
    }
    return readdirSync(dir).flatMap((name) => {
        const full = join(dir, name);
        if (statSync(full).isDirectory()) {
            return walk(full, keep);
        }
        return keep(full) ? [full] : [];
    });
}

function docFiles() {
    return DOCS.flatMap((entry) => {
        const full = join(ROOT, entry);
        if (!existsSync(full)) {
            return [];
        }
        return statSync(full).isDirectory() ? walk(full, (file) => file.endsWith(".md")) : [full];
    });
}

function checkLinks(file) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
        const target = match[1];
        if (/^[a-z]+:/i.test(target)) {
            continue;
        }
        if (!existsSync(normalize(join(dirname(file), target)))) {
            errors.push(`${relative(ROOT, file)}: broken link ${target}`);
        }
    }
}

function checkJson(file) {
    try {
        JSON.parse(readFileSync(file, "utf8"));
    } catch (error) {
        errors.push(`${relative(ROOT, file)}: invalid JSON (${error.message})`);
    }
}

function frontmatter(text) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (!match) {
        return null;
    }
    return Object.fromEntries(
        match[1]
            .split(/\r?\n/)
            .map((line) => /^([A-Za-z_]+):\s*(.*)$/.exec(line))
            .filter(Boolean)
            .map(([, key, value]) => [key, value.replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, "")])
    );
}

function checkLesson(file) {
    const fields = frontmatter(readFileSync(file, "utf8"));
    const name = relative(ROOT, file);
    if (fields === null) {
        errors.push(`${name}: missing frontmatter`);
        return;
    }
    if (!fields.slug) {
        errors.push(`${name}: frontmatter without slug`);
    }
    if (!LESSON_VERDICTS.has(fields.veredito)) {
        errors.push(`${name}: veredito must be kill or pivot, found "${fields.veredito ?? ""}"`);
    }
}

function checkOutcome(file) {
    const fields = frontmatter(readFileSync(file, "utf8"));
    const name = relative(ROOT, file);
    if (fields === null) {
        errors.push(`${name}: missing frontmatter`);
        return;
    }
    if (fields.slug !== basename(dirname(file))) {
        errors.push(`${name}: slug must be the folder name, found "${fields.slug ?? ""}"`);
    }
    if (!OUTCOME_VERDICTS.has(fields.veredito)) {
        errors.push(`${name}: veredito must be kill or graduate, found "${fields.veredito ?? ""}"`);
    }
}

const docs = docFiles();
docs.forEach(checkLinks);
const ideas = join(ROOT, "ideas");
const jsonFiles = walk(ideas, (file) => file.endsWith(".json"));
jsonFiles.forEach(checkJson);
const lessons = walk(ideas, (file) => file.endsWith(`${join("/", "lesson.md")}`));
lessons.forEach(checkLesson);
const outcomes = walk(ideas, (file) => file.endsWith(`${join("/", "outcome.md")}`));
outcomes.forEach(checkOutcome);
if (existsSync(join(ideas, "PORTFOLIO.md"))) {
    errors.push("ideas/PORTFOLIO.md is back: each idea records its result in ideas/<slug>/outcome.md");
}
if (!existsSync(join(ROOT, ".kanban", "board.yml"))) {
    errors.push(".kanban/board.yml is missing");
}

const counts = `${lessons.length} lessons, ${outcomes.length} outcomes`;
console.info(`${docs.length} docs, ${jsonFiles.length} JSON files, ${counts} checked.`);
if (errors.length > 0) {
    for (const error of errors) {
        console.error(error);
    }
    process.exitCode = 1;
}
