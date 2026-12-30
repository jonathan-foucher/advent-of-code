import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const WIDTH = 25
const HEIGHT = 6
const SIZE = WIDTH * HEIGHT
const BLACK_PIXEL = 0
const TRANSPARENT_PIXEL = 2

const data = readFile(FILE_NAME)[0]
  .split('')
  .map((n) => Number.parseInt(n))

const N_LAYERS = data.length / (WIDTH * HEIGHT)

const image = []
for (let y = 0; y < HEIGHT; y++) {
  image.push(Array(WIDTH).fill(undefined))
}

for (let i = 0; i < N_LAYERS; i++) {
  for (let j = 0; j < SIZE; j++) {
    const value = data[i * SIZE + j]
    if (value === TRANSPARENT_PIXEL) {
      continue
    }

    const x = j % WIDTH
    const y = Math.floor(j / WIDTH)
    if (image[y][x] !== undefined) {
      continue
    }

    image[y][x] = value === BLACK_PIXEL ? ' ' : '#'
  }
}

const result = image.map((row) => row.join('')).join('\n')

console.log(result)
