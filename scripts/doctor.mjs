import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const repoRoot = process.cwd();
const verbose = process.argv.includes("--verbose");
const envFile = path.join(repoRoot, ".env");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const values = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const equalIndex = trimmed.indexOf("=");
    if (equalIndex === -1) continue;
    const key = trimmed.slice(0, equalIndex).trim();
    let value = trimmed.slice(equalIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    values[key] = value;
  }

  return values;
}

const fileEnv = loadEnvFile(envFile);

function getSetting(name, fallback = "") {
  return process.env[name] || fileEnv[name] || fallback;
}

function exists(targetPath) {
  return Boolean(targetPath) && fs.existsSync(targetPath);
}

function isDirectory(targetPath) {
  try {
    return fs.statSync(targetPath).isDirectory();
  } catch {
    return false;
  }
}

function isWritable(targetPath) {
  try {
    fs.accessSync(targetPath, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function check(label, ok, detail, fix = "") {
  return { label, ok, detail, fix };
}

const vaultRoot = getSetting("VAULT_ROOT", "/mnt/h/Knowledge/MainVault/MainVault");
const rawSourcesRoot = getSetting("RAW_SOURCES_ROOT", "/mnt/h/Knowledge/raw_sources");
const exportsRoot = getSetting("EXPORTS_ROOT", "/mnt/h/Knowledge/exports");
const templatesRoot = path.join(vaultRoot, "99_templates");
const syncedKbRoot = path.join(vaultRoot, "50_synced_kb");
const requiredTemplates = [
  "inbox_source.md",
  "distilled_note.md",
  "article_draft.md"
];
const requiredVaultDirs = [
  "00_inbox",
  "10_distilled",
  "20_crystals",
  "30_projects",
  "40_outputs",
  "90_reviews",
  "99_templates",
  "50_synced_kb",
  "assets"
];
const results = [];

results.push(
  check(
    "repo root",
    exists(path.join(repoRoot, ".git")),
    repoRoot,
    "Run git init in the repo root if needed."
  )
);

results.push(
  check(
    ".env file",
    exists(envFile),
    exists(envFile) ? envFile : `${envFile} is missing`,
    "Copy .env.example to .env and fill in your local values."
  )
);

results.push(
  check(
    "vault root",
    isDirectory(vaultRoot),
    vaultRoot,
    "Set VAULT_ROOT to the Obsidian Vault path in WSL format."
  )
);

results.push(
  check(
    "vault writable",
    isWritable(vaultRoot),
    vaultRoot,
    "Check WSL access permissions for the Vault path."
  )
);

results.push(
  check(
    "raw sources root",
    isDirectory(rawSourcesRoot),
    rawSourcesRoot,
    "Create the raw sources directory or fix RAW_SOURCES_ROOT."
  )
);

results.push(
  check(
    "exports root",
    isDirectory(exportsRoot),
    exportsRoot,
    "Create the exports directory or fix EXPORTS_ROOT."
  )
);

for (const dir of requiredVaultDirs) {
  const fullPath = path.join(vaultRoot, dir);
  results.push(
    check(
      `vault dir ${dir}`,
      isDirectory(fullPath),
      fullPath,
      `Create ${dir} under the Vault root.`
    )
  );
}

for (const templateName of requiredTemplates) {
  const fullPath = path.join(templatesRoot, templateName);
  results.push(
    check(
      `template ${templateName}`,
      exists(fullPath),
      fullPath,
      `Create or restore ${templateName} in 99_templates.`
    )
  );
}

const keyChecks = [
  {
    name: "OPENAI_API_KEY",
    required: true
  },
  {
    name: "ANTHROPIC_API_KEY",
    required: false
  },
  {
    name: "GOOGLE_API_KEY",
    required: false
  }
];

for (const keyCheck of keyChecks) {
  const value = getSetting(keyCheck.name);
  const ok = keyCheck.required ? Boolean(value) : true;
  const detail = value ? `${keyCheck.name} is set` : `${keyCheck.name} is not set`;
  const fix = keyCheck.required
    ? `Set ${keyCheck.name} in .env before running model-powered flows.`
    : `Optional. Set ${keyCheck.name} only if that provider will be used.`;
  results.push(check(`env ${keyCheck.name}`, ok, detail, fix));
}

results.push(
  check(
    "synced knowledge root",
    isDirectory(syncedKbRoot),
    syncedKbRoot,
    "Create 50_synced_kb in the Vault for imported knowledge libraries."
  )
);

const passed = results.filter((item) => item.ok).length;
const failed = results.length - passed;

console.log("Knowledge System Doctor");
console.log("=======================");
console.log(`Repo: ${repoRoot}`);
console.log(`Vault: ${vaultRoot}`);
console.log("");

for (const item of results) {
  const marker = item.ok ? "[OK]" : "[FAIL]";
  console.log(`${marker} ${item.label}: ${item.detail}`);
  if (!item.ok || verbose) {
    console.log(`      fix: ${item.fix}`);
  }
}

console.log("");
console.log(`Summary: ${passed} passed, ${failed} failed.`);

if (failed > 0) {
  process.exitCode = 1;
}

