import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const masses = readFile(FILE_NAME).map((line) => Number.parseInt(line))

let result = 0

for (const mass of masses) {
  let currentMass = mass
  result -= mass
  while (currentMass > 0) {
    result += currentMass
    currentMass = Math.floor(currentMass / 3) - 2
  }
}

console.log(result)
