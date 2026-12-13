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

const distances = []
for (const nanobot of nanobots) {
  const x = nanobot.x + (nanobot.x < 0 ? nanobot.r : -nanobot.r)
  const y = nanobot.y + (nanobot.y < 0 ? nanobot.r : -nanobot.r)
  const z = nanobot.z + (nanobot.z < 0 ? nanobot.r : -nanobot.r)

  const corners = [
    [x, nanobot.y, nanobot.z],
    [nanobot.x, y, nanobot.z],
    [nanobot.x, nanobot.y, z],
  ]

  for (const [x, y, z] of corners) {
    const distance = Math.abs(x) + Math.abs(y) + Math.abs(z)
    const found = distances.find((d) => d.distance === distance)
    if (found !== undefined) {
      found.count++
    } else {
      distances.push({ distance, count: 1 })
    }
  }
}

distances.sort((a, b) => b.count - a.count)

const result = distances[0].distance

console.log(result)
