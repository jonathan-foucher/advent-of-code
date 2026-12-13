import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME)

const nanobots = []
for (const line of lines) {
  const regexResult = /pos=<(?<x>-?\d+),(?<y>-?\d+),(?<z>-?\d+)>, r=(?<r>\d+)/.exec(line)
  if (regexResult !== null) {
    nanobots.push({
      x: Number.parseInt(regexResult.groups.x),
      y: Number.parseInt(regexResult.groups.y),
      z: Number.parseInt(regexResult.groups.z),
      r: Number.parseInt(regexResult.groups.r),
    })
  }
}

let strongestNanobot = nanobots[0]
for (const nanobot of nanobots) {
  if (nanobot.r > strongestNanobot.r) {
    strongestNanobot = nanobot
  }
}

let result = 0
for (const nanobot of nanobots) {
  const deltaX = Math.abs(nanobot.x - strongestNanobot.x)
  const deltaY = Math.abs(nanobot.y - strongestNanobot.y)
  const deltaZ = Math.abs(nanobot.z - strongestNanobot.z)

  if (deltaX + deltaY + deltaZ <= strongestNanobot.r) {
    result++
  }
}

console.log(result)
