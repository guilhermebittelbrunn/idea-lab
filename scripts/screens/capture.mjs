#!/usr/bin/env node
// Turns each screen HTML of a folder into a PNG with the headless Chrome, Chromium, Edge or Brave already installed.
// No npm dependency on purpose: the runner must work on a machine where nobody installed Playwright browsers.
//
// Usage: node scripts/screens/capture.mjs <folder> [--width 1440] [--height 1600]
// A screen sets its own size with <meta name="capture" content="390x1400">.
// Exit codes: 0 every screen captured, 1 a capture failed, 2 no browser on this machine, 3 wrong input.

import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const APP_PATHS = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
];
const ON_PATH = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"];
const UPLOAD_LIMIT_BYTES = 3 * 1024 * 1024;

function fail(code, message) {
    console.error(message);
    process.exit(code);
}

function findBrowser() {
    const fromEnv = process.env.CHROME_PATH;
    if (fromEnv && existsSync(fromEnv)) {
        return fromEnv;
    }
    const app = APP_PATHS.find((candidate) => existsSync(candidate));
    if (app) {
        return app;
    }
    for (const name of ON_PATH) {
        const found = spawnSync("which", [name], { encoding: "utf8" });
        if (found.status === 0 && found.stdout.trim()) {
            return found.stdout.trim();
        }
    }
    return null;
}

function parseArgs(argv) {
    const options = { folder: null, width: 1440, height: 1600 };
    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === "--width" || arg === "--height") {
            const value = Number.parseInt(argv[index + 1] ?? "", 10);
            if (!Number.isInteger(value) || value < 200 || value > 6000) {
                fail(3, `${arg} needs a number between 200 and 6000`);
            }
            options[arg.slice(2)] = value;
            index += 1;
        } else if (options.folder === null) {
            options.folder = resolve(arg);
        } else {
            fail(3, `unexpected argument ${arg}`);
        }
    }
    return options;
}

function sizeOf(html, fallback) {
    const match = /<meta\s+name=["']capture["']\s+content=["'](\d{3,4})x(\d{3,4})["']/i.exec(html);
    return match ? { width: Number(match[1]), height: Number(match[2]) } : fallback;
}

const options = parseArgs(process.argv.slice(2));
if (options.folder === null || !existsSync(options.folder) || !statSync(options.folder).isDirectory()) {
    fail(3, "usage: node scripts/screens/capture.mjs <folder> [--width 1440] [--height 1600]");
}
const screens = readdirSync(options.folder).filter((name) => name.endsWith(".html")).sort();
if (screens.length === 0) {
    fail(3, `no .html screen in ${options.folder}`);
}
const browser = findBrowser();
if (browser === null) {
    fail(2, "no Chrome, Chromium, Edge or Brave on this machine (set CHROME_PATH to use another one)");
}

// A separate profile keeps the capture away from the Chrome the person has open, which locks the default one.
const profile = mkdtempSync(join(tmpdir(), "capture-"));
const sandbox = process.getuid?.() === 0 ? ["--no-sandbox"] : [];
let failures = 0;
try {
    for (const name of screens) {
        const file = join(options.folder, name);
        const output = file.replace(/\.html$/, ".png");
        const { width, height } = sizeOf(readFileSync(file, "utf8"), options);
        rmSync(output, { force: true });
        const run = spawnSync(
            browser,
            [
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--no-first-run",
                "--no-default-browser-check",
                ...sandbox,
                `--user-data-dir=${profile}`,
                "--force-device-scale-factor=1",
                `--window-size=${width},${height}`,
                "--virtual-time-budget=4000",
                `--screenshot=${output}`,
                pathToFileURL(file).href,
            ],
            { encoding: "utf8", timeout: 90_000 }
        );
        if (!existsSync(output)) {
            failures += 1;
            console.error(`${name}: no PNG (${(run.stderr ?? "").trim().split("\n").pop() || `exit ${run.status}`})`);
            continue;
        }
        const bytes = statSync(output).size;
        const warning = bytes > UPLOAD_LIMIT_BYTES ? " (over the 3 MiB board limit: lower the height)" : "";
        console.info(`${name.replace(/\.html$/, ".png")} ${width}x${height} ${Math.round(bytes / 1024)} KB${warning}`);
    }
} finally {
    rmSync(profile, { recursive: true, force: true });
}
process.exitCode = failures > 0 ? 1 : 0;
