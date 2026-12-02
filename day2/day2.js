const fs = require("fs");

const content = fs.readFileSync("input.txt", "utf-8");
const strArr = content.trim().split("");

const colorPositions = new Map([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

function part1(strArr) {
  let currentPos = 0;
  let totalDistance = 0;

  for (str of strArr) {
    const targetPos = colorPositions.get(str);

    if (targetPos > currentPos) {
      totalDistance += targetPos - currentPos;
    } else {
      totalDistance += 6 - currentPos + targetPos;
    }

    currentPos = targetPos;
  }
  return totalDistance;
}

function part2(strArr) {
  const counts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };
  for (str of strArr) {
    counts[str]++;
  }
  let currentPos = 0;
  let totalDistance = 0;

  for (let step = 0; step < strArr.length; step++) {
    let bestColor = null;
    let maxDist = -1;

    for (const [color, targetPos] of colorPositions) {
      if (counts[color] > 0) {
        const dist =
          targetPos > currentPos
            ? targetPos - currentPos
            : 6 - currentPos + targetPos;

        if (dist > maxDist) {
          maxDist = dist;
          bestColor = color;
        }
      }
    }

    counts[bestColor]--;
    totalDistance += maxDist;
    currentPos = colorPositions.get(bestColor);
  }

  return totalDistance;
}

console.log("part 1: ", part1(strArr));
console.log("part 2: ", part2(strArr));
