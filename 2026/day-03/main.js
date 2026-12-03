import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME).map((line) => line.split(''))

const SIZE = lines.length

const MAP = new Map()
for (let x = 0; x < SIZE; x++) {
  for (let y = 0; y < SIZE; y++) {
    const key = `${x}-${y}`
    MAP.set(key, lines[x][y] === '#')
  }
}

let result = 0
for (let x = 0; x < SIZE - 1; x++) {
  for (let y = 0; y < SIZE - 1; y++) {
    const key = `${x}-${y}`

    if (MAP.get(key)) {
      for (let z = 1; z < SIZE - Math.max(x, y); z++) {
        if (MAP.get(`${x + z}-${y}`) && MAP.get(`${x}-${y + z}`) && MAP.get(`${x + z}-${y + z}`)) {
          result++
        }
      }
    }
  }
}

console.log(result)
