import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const ASTEROID_CHAR = '#'
const VAPORISED_TARGET = 200
const X_COEFFICIENT = 100

const ASTEROID_MAP = readFile(FILE_NAME).map((line) => line.split(''))
const HEIGHT = ASTEROID_MAP.length
const WIDTH = ASTEROID_MAP[0].length

const getKey = (x, y) => `${x},${y}`
const extractKeyPosition = (key) => ({
  x: Number.parseInt(key.split(',')[0]),
  y: Number.parseInt(key.split(',')[1]),
})

const ASTEROIDS = new Set()
for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    if (ASTEROID_MAP[y][x] === ASTEROID_CHAR) {
      const key = getKey(x, y)
      ASTEROIDS.add(key)
    }
  }
}

const getAsteroidsByDirection = (x0, y0) => {
  const asteroidsByDirection = new Map()
  for (const key of ASTEROIDS) {
    const { x, y } = extractKeyPosition(key)
    const dx = x - x0
    const dy = y - y0

    if (dx === 0 && dy === 0) {
      continue
    }

    const directionKey = (Math.atan2(dy, dx) + (5 * Math.PI) / 2) % (2 * Math.PI)
    if (asteroidsByDirection.has(directionKey)) {
      asteroidsByDirection.get(directionKey).push(key)
    } else {
      asteroidsByDirection.set(directionKey, [key])
    }
  }
  return asteroidsByDirection
}

let maxDirections = 0,
  station,
  asteroidsByDirection
for (const asteroid of [...ASTEROIDS]) {
  const { x, y } = extractKeyPosition(asteroid)
  const current = getAsteroidsByDirection(x, y)
  const directions = current.size

  if (directions > maxDirections) {
    maxDirections = directions
    station = extractKeyPosition(asteroid)
    asteroidsByDirection = current
  }
}

for (const [key, asteroids] of [...asteroidsByDirection]) {
  asteroidsByDirection.set(
    key,
    asteroids
      .map((asteroid) => extractKeyPosition(asteroid))
      .toSorted((a, b) => {
        const da = Math.abs(station.x - a.x) + Math.abs(station.y - a.y)
        const db = Math.abs(station.x - b.x) + Math.abs(station.y - b.y)
        return db - da
      })
  )
}

const asteroids = [...asteroidsByDirection].sort(([a], [b]) => a - b).map(([, asteroidList]) => asteroidList)

let i = 0,
  vaporised = 0
while (vaporised < VAPORISED_TARGET - 1) {
  const current = asteroids[i]
  if (current.length > 0) {
    vaporised++
    current.pop()
  }
  i = i + 1
}
const target = asteroids[i].toReversed()[0]
const result = X_COEFFICIENT * target.x + target.y

console.log(result)
