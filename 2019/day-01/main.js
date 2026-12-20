import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const masses = readFile(FILE_NAME).map((line) => Number.parseInt(line))

let result = 0

for (const mass of masses) {
  result += Math.floor(mass / 3) - 2
}

console.log(result)
