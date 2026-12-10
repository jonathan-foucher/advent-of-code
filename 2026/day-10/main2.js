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
        isWall: value === '#',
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

const setPositionScores = (position, region, path) => {
  position.score = path.size

  for (const [deltaX, deltaY] of DIRECTIONS) {
    const key = `${position.x + deltaX}_${position.y + deltaY}`
    const nextPosition = region.get(key)
    if (!nextPosition.isWall && !path.has(key)) {
      path.add(key)
      setPositionScores(nextPosition, region, path)
      path.delete(key)
    }
  }
}

for (const region of regions) {
  for (const [, shelter] of region) {
    if (shelter.isShelter) {
      const key = `${shelter.x}_${shelter.y}`
      setPositionScores(shelter, region, new Set([key]))
    }
  }
}

let bestScore
let bestScoreByKey

const calculateBestScore = (robots, region, path, n = 0) => {
  const minLeft = Math.max(...robots.map((robot) => robot.score))
  if (bestScore <= n + minLeft - 1) {
    return
  }

  if (robots.every((robot) => robot.isShelter)) {
    bestScore = n
    return
  }

  const options = []
  for (const [deltaX, deltaY] of DIRECTIONS) {
    const newRobots = []
    let score = 0
    for (const robot of robots) {
      const newKey = `${robot.x + deltaX}_${robot.y + deltaY}`
      const newRobot = region.get(newKey)

      if (newRobot.isWall) {
        newRobots.push(robot)
      } else {
        newRobots.push(newRobot)
        score += (robot.score - newRobot.score) * robot.score
      }
    }
    options.push({ score, newRobots })
  }

  options.sort((a, b) => b.score - a.score)

  for (const option of options) {
    let pathKey = ''
    for (const robot of option.newRobots) {
      pathKey += `${robot.x}_${robot.y},`
    }
    if (!path.has(pathKey)) {
      const bestKeyScore = bestScoreByKey.get(pathKey)
      if (bestKeyScore === undefined || bestKeyScore > n + 1) {
        path.add(pathKey)
        bestScoreByKey.set(pathKey, n + 1)
        calculateBestScore(option.newRobots, region, path, n + 1)
        path.delete(pathKey)
      }
    }
  }
}

let result = 1
for (const region of regions) {
  const robots = []
  for (const [, robot] of region) {
    if (robot.isRobot) {
      robots.push(robot)
    }
  }
  bestScore = Number.MAX_SAFE_INTEGER
  bestScoreByKey = new Map()
  let key = ''
  for (const robot of robots) {
    key += `${robot.x}_${robot.y},`
  }

  calculateBestScore(robots, region, new Set([key]))
  result *= bestScore
}

console.log(result)
