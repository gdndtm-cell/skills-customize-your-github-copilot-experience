const fs = require("fs");
const path = require("path");

const [id, title, description, ...extraArgs] = process.argv.slice(2);

if (!id || !title || !description || extraArgs.length > 0) {
  console.error(
    'Usage: node .github/skills/new-assignment/scripts/update-config.js <id> "<title>" "<description>"',
  );
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
  console.error("Error: Assignment ID must use lowercase kebab-case");
  process.exit(1);
}

const repoRoot = path.resolve(__dirname, "../../../../");
const configPath = path.join(repoRoot, "config.json");
const assignmentPath = path.join(repoRoot, "assignments", id);

if (!fs.existsSync(assignmentPath) || !fs.statSync(assignmentPath).isDirectory()) {
  console.error(`Error: Assignment folder not found: assignments/${id}`);
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
if (!Array.isArray(config.assignments)) {
  console.error('Error: "assignments" must be an array in config.json');
  process.exit(1);
}

if (config.assignments.some((assignment) => assignment.id === id)) {
  console.error(`Error: Assignment "${id}" is already registered in config.json`);
  process.exit(1);
}

const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  .toISOString()
  .split("T")[0];

config.assignments.push({
  id,
  title,
  description,
  path: `assignments/${id}`,
  dueDate,
});

fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Added "${title}" (due ${dueDate})`);
