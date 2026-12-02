import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const PATTERN = 'roygbv'
const PATTERN_LENGTH = PATTERN.length

let cursor = 0

const program = readFile(FILE_NAME)
  .map((line) => line)[0]
  .split('')

const PROGAM_LENGTH = program.length

const getNextFurtherAvailableColor = (cursor, program) => {
  const color = PATTERN[(cursor + PATTERN_LENGTH) % PATTERN_LENGTH]
  if (program.includes(color)) {
    return color
  }

  return getNextFurtherAvailableColor(cursor - 1, program)
}

for (let i = 0; i < PROGAM_LENGTH; i++) {
  const nextColor = getNextFurtherAvailableColor(cursor, program)
  cursor++

  while (nextColor !== PATTERN[cursor % PATTERN_LENGTH]) {
    cursor++
  }

  const index = program.findIndex((color) => color === nextColor)
  program.splice(index, 1)
}

console.log(cursor)
