import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const PATTERN = 'roygbv'
const PATTERN_LENGTH = PATTERN.length

let cursor = 0

const program = readFile(FILE_NAME).map((line) => line)[0]

for (const step of program) {
  cursor++

  while (step !== PATTERN[cursor % PATTERN_LENGTH]) {
    cursor++
  }
}

console.log(cursor)
