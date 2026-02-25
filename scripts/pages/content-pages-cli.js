#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const {
  getAllContentPages,
  getContentPageById,
  createContentPage,
  updateContentPage,
  deleteContentPage,
} = require("../bc-service");

function parseArgs() {
  const [, , cmd, ...rest] = process.argv;
  return { cmd, rest };
}

function readJsonFile(p) {
  const abs = path.resolve(p);
  return JSON.parse(fs.readFileSync(abs, "utf8"));
}

async function main() {
  const { cmd, rest } = parseArgs();

  if (!cmd) {
    console.log(
      "Usage: node scripts/pages/content-pages-cli.js list | get <id> | create <jsonFile> | update <id> <jsonFile> | delete <id>"
    );
    process.exit(1);
  }

  try {
    if (cmd === "list") {
      const pages = await getAllContentPages();
      console.log(JSON.stringify(pages, null, 2));
      return;
    }

    if (cmd === "get") {
      const id = Number(rest[0]);
      if (!Number.isFinite(id)) throw new Error("Missing or invalid id");
      const page = await getContentPageById(id);
      console.log(JSON.stringify(page, null, 2));
      return;
    }

    if (cmd === "create") {
      const file = rest[0];
      if (!file) throw new Error("Missing json file path");
      const payload = readJsonFile(file);
      const resp = await createContentPage(payload);
      console.log(JSON.stringify(resp, null, 2));
      return;
    }

    if (cmd === "update") {
      const id = Number(rest[0]);
      const file = rest[1];
      if (!Number.isFinite(id)) throw new Error("Missing or invalid id");
      if (!file) throw new Error("Missing json file path");
      const payload = readJsonFile(file);
      const resp = await updateContentPage(id, payload);
      console.log(JSON.stringify(resp, null, 2));
      return;
    }

    if (cmd === "delete") {
      const id = Number(rest[0]);
      if (!Number.isFinite(id)) throw new Error("Missing or invalid id");
      const resp = await deleteContentPage(id);
      console.log(JSON.stringify(resp, null, 2));
      return;
    }

    console.log("Unknown command");
    process.exit(1);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

main();
