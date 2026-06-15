const fs = require("fs");
const path = require("path");

const buildDir = path.resolve(__dirname, "..", "build", "contracts");
const targetDir = path.resolve(__dirname, "..", "public", "contracts");

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const files = fs.readdirSync(buildDir).filter((file) => file.endsWith(".json"));
for (const file of files) {
  const source = path.join(buildDir, file);
  const target = path.join(targetDir, file);
  fs.copyFileSync(source, target);
}

console.log("Artifacts copiés dans public/contracts");
