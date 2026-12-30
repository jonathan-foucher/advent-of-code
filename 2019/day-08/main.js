import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const WIDTH = 25
const HEIGHT = 6
const SIZE = WIDTH * HEIGHT

const data = readFile(FILE_NAME)[0]
  .split('')
  .map((n) => Number.parseInt(n))

const N_LAYERS = data.length / (WIDTH * HEIGHT)
const MAX_VALUE = Math.max(...data)

const countsByLayer = new Map()

for (let i = 0; i < N_LAYERS; i++) {
  const counts = Array(MAX_VALUE + 1).fill(0)
  for (let j = 0; j < SIZE; j++) {
    const value = data[i * SIZE + j]
    counts[value]++
  }
  countsByLayer.set(i, counts)
}

let minZero = Number.MAX_SAFE_INTEGER,
  result
for (const [, counts] of countsByLayer) {
  if (minZero > counts[0]) {
    minZero = counts[0]
    result = counts[1] * counts[2]
  }
}

console.log(result)
