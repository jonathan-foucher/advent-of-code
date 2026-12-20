import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const wires = readFile(FILE_NAME).map((line) =>
  line.split(',').map((instruction) => {
    const chars = instruction.split('')
    const direction = chars.shift()
    const steps = Number.parseInt(chars.join(''))
    return { direction, steps }
  })
)

const DELATA_BY_DIRECTION = new Map([
  ['L', { x: -1, y: 0 }],
  ['D', { x: 0, y: -1 }],
  ['R', { x: 1, y: 0 }],
  ['U', { x: 0, y: 1 }],
])

const getPath = (instructions) => {
  const path = new Set()
  let x = 0,
    y = 0
  for (const instruction of instructions) {
    const delta = DELATA_BY_DIRECTION.get(instruction.direction)
    for (let _ = 0; _ < instruction.steps; _++) {
      x += delta.x
      y += delta.y
      path.add(`${x},${y}`)
    }
  }
  return path
}

const wirePath1 = getPath(wires[0])
const wirePath2 = getPath(wires[1])

const result = Math.min(
  ...[...wirePath1]
    .filter((position) => wirePath2.has(position))
    .map((position) => {
      const [x, y] = position.split(',').map((n) => Number.parseInt(n))
      return Math.abs(x) + Math.abs(y)
    })
)

console.log(result)
