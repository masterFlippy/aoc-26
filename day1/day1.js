const fs = require("fs");

const content = fs.readFileSync("input.txt", "utf-8");
const numArr = content.trim().split(/\r?\n/).map(Number);
const counts = new Map();

for (const num of numArr) {
  counts.set(num, (counts.get(num) || 0) + 1);
}

console.log(
  "part 1: ",
  [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((sum, entry) => sum * entry[0], 1),
);

console.log(
  "part 2: ",
  [...counts.entries()]
    .sort((a, b) => a[1] - b[1] || b[0] - a[0])
    .slice(0, 3)
    .reduce((sum, entry) => sum * entry[0], 1),
);
