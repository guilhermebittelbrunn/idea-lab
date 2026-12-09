#!/usr/bin/env node
// Prints the portfolio and the lessons of every idea, read from ideas/<slug>/outcome.md and ideas/<slug>/lesson.md.
// It writes nothing: a shared index edited by every card is what made the card pull requests conflict.
//
// Usage: node scripts/ideas-index.mjs

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const IDEAS = join(ROOT, "ideas");

function parse(text) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
    if (!match) {
        return { fields: {}, body: text.trim() };
    }
    const fields = {};
    for (const line of match[1].split(/\r?\n/)) {
        const entry = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
        if (!entry) {
            continue;
        }
        const value = entry[2].replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, "");
        fields[entry[1]] = value === "" || value === "null" ? null : value;
    }
    return { fields, body: match[2].trim() };
}

function list(value) {
    if (!value) {
        return [];
    }
    return value
        .replace(/^\[|\]$/g, "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}

function readFile(slug, name) {
    const file = join(IDEAS, slug, name);
    return existsSync(file) ? parse(readFileSync(file, "utf8")) : null;
}

function catalog() {
    const file = join(IDEAS, "LESSONS.md");
    if (!existsSync(file)) {
        return [];
    }
    return [...readFileSync(file, "utf8").matchAll(/^\| `([a-z0-9-]+)` \| (.+?) \|\s*$/gm)].map(([, id, text]) => ({
        id,
        text,
    }));
}

function nested(body, name) {
    return body
        .split("\n")
        .map((line) => {
            if (line.startsWith("# ")) {
                return line.slice(2).replace(`${name}: `, "");
            }
            return line.replace(/^(#+) /, (_, hashes) => `${"#".repeat(Math.min(hashes.length + 2, 6))} `);
        })
        .join("\n");
}

function cell(text) {
    return (text ?? "").replace(/\|/g, "\\|");
}

const ideas = readdirSync(IDEAS)
    .filter((name) => statSync(join(IDEAS, name)).isDirectory())
    .map((slug) => {
        const outcome = readFile(slug, "outcome.md");
        const lesson = readFile(slug, "lesson.md");
        const idea = readFile(slug, "idea.md");
        const name = outcome?.fields.nome ?? lesson?.fields.nome ?? idea?.fields.title ?? slug;
        return { slug, name, outcome, lesson };
    })
    .sort((a, b) => {
        const byDate = (a.outcome?.fields.data ?? "9999").localeCompare(b.outcome?.fields.data ?? "9999");
        return byDate || a.slug.localeCompare(b.slug);
    });

const out = [];
out.push("# Portfólio de ideias", "");
out.push("Gerado pelo `node scripts/ideas-index.mjs` a partir de `ideas/*/outcome.md` e `ideas/*/lesson.md`.", "");
out.push("| Ideia | Etapa | Nota | Veredito | Repositório | Lançamento |");
out.push("| --- | --- | --- | --- | --- | --- |");
for (const { slug, name, outcome } of ideas) {
    const fields = outcome?.fields ?? {};
    const reason = fields.motivo ? `: ${fields.motivo}` : "";
    const verdict = fields.veredito ? `\`${fields.veredito}\`${reason}` : "sem `outcome.md`";
    const columns = [
        `${cell(name)} (\`${slug}\`)`,
        fields.etapa ?? "",
        fields.nota ?? "",
        cell(verdict),
        cell(fields.repositorio ?? "sem repositório"),
        fields.lancamento ?? "",
    ];
    out.push(`| ${columns.join(" | ")} |`);
}

const graduated = ideas.filter((idea) => idea.outcome?.fields.veredito === "graduate");
const killed = ideas.filter((idea) => idea.outcome?.fields.veredito === "kill");
out.push("", "## Resumo", "", "| Ideias | Graduadas | Mortas | Sem resultado |", "| --- | --- | --- | --- |");
const pending = ideas.length - graduated.length - killed.length;
out.push(`| ${ideas.length} | ${graduated.length} | ${killed.length} | ${pending} |`);

const withLesson = ideas.filter((idea) => idea.lesson);
const known = catalog();
const knownIds = new Set(known.map((pattern) => pattern.id));
const cited = new Set(withLesson.flatMap((idea) => list(idea.lesson.fields.padroes)));
const unknown = [...cited].filter((id) => !knownIds.has(id)).sort();
out.push("", "## Padrões", "", "| Padrão | Ideias | Quais |", "| --- | --- | --- |");
for (const { id } of known) {
    const slugs = withLesson
        .filter((idea) => list(idea.lesson.fields.padroes).includes(id))
        .map((idea) => idea.slug);
    out.push(`| \`${id}\` | ${slugs.length} | ${slugs.map((slug) => `\`${slug}\``).join(", ")} |`);
}
if (unknown.length > 0) {
    out.push("", `Fora da tabela do \`ideas/LESSONS.md\`: ${unknown.map((id) => `\`${id}\``).join(", ")}.`);
}

out.push("", "## O que passou", "");
if (graduated.length === 0) {
    out.push("_Nenhuma ainda._");
}
for (const { slug, name, outcome } of graduated) {
    const body = outcome.body.replace(/^# .*\n*/, "").replace(/^## O que passou\n*/, "");
    out.push(`### ${name} (${slug})`, "", `Nota final ${outcome.fields.nota ?? "?"}/35.`, "", nested(body, name), "");
}

out.push("", "## Lições", "", "Mais recente primeiro.", "");
const lessons = [...withLesson].sort((a, b) => (b.lesson.fields.data ?? "").localeCompare(a.lesson.fields.data ?? ""));
for (const { slug, name, lesson } of lessons) {
    const fields = lesson.fields;
    const patterns = list(fields.padroes).map((id) => `\`${id}\``).join(", ");
    out.push(`### ${name} (${slug})`, "");
    const when = `${fields.etapa ?? "?"} (${fields.data ?? "sem data"})`;
    out.push(`- **Etapa:** ${when}, veredito \`${fields.veredito ?? "?"}\`.`);
    out.push(`- **Padrões:** ${patterns || "nenhum"}.`, "");
    out.push(nested(lesson.body, name), "");
}

console.log(`${out.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`);
