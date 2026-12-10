import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME).map((line) => line.split(''))

let regions = []
let region = new Map()
let y = 0
for (let i = 0; i < lines.length; i++) {
  if (lines[i].length === 0) {
    regions.push(region)
    region = new Map()
    y = 0
  } else {
    for (let x = 0; x < lines[i].length; x++) {
      const value = lines[i][x]
      const key = `${x}_${y}`
      region.set(key, {
        x,
        y,
        isRobot: value === '@',
        isShelter: value === 'S',
        isWall: value === '#' || value === '@',
      })
    }
    y++
  }
}
regions.push(region)

const DIRECTIONS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
]

const getNumberInstructions = (robot, region, path) => {
  if (robot.isShelter) {
    return path.size
  }

  for (const [deltaX, deltaY] of DIRECTIONS) {
    const key = `${robot.x + deltaX}_${robot.y + deltaY}`
    const nextPosition = region.get(key)
    if (!nextPosition.isWall && !path.has(key)) {
      path.add(key)
      const pathResult = getNumberInstructions(nextPosition, region, path)
      if (pathResult !== undefined) {
        return pathResult
      } else {
        path.delete(key)
      }
    }
  }
}

let result = 1
for (const region of regions) {
  let regionResult = 0
  for (const [, robot] of region) {
    if (robot.isRobot) {
      regionResult += getNumberInstructions(robot, region, new Set())
    }
  }
  result *= regionResult
}

console.log(result)
