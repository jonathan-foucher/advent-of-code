import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const ASTEROID_CHAR = '#'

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

const getGreatestCommonDivisor = (a, b) => {
  a = Math.abs(a)
  b = Math.abs(b)

  while (b !== 0) {
    ;[a, b] = [b, a % b]
  }
  return a
}

const countDirections = (x0, y0) => {
  const directions = new Set()
  for (const key of ASTEROIDS) {
    const { x, y } = extractKeyPosition(key)
    const dx = x - x0
    const dy = y - y0

    if (dx === 0 && dy === 0) {
      continue
    }

    const gcd = getGreatestCommonDivisor(dx, dy)
    directions.add(`${dx / gcd},${dy / gcd}`)
  }
  return directions.size
}

let result = 0
for (const asteroid of [...ASTEROIDS]) {
  const { x, y } = extractKeyPosition(asteroid)
  const directions = countDirections(x, y)

  if (directions > result) {
    result = directions
  }
}

console.log(result)
