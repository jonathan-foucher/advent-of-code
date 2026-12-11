import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const NUMBER_REGEX = /(\d+|-\d+)/g

const INSTRUCTIONS = readFile(FILE_NAME).map((line) => {
  const instruction = line.split(' if ')
  return {
    op: instruction[0].includes(' + ') ? '+' : '-',
    value: Number.parseInt(instruction[0].match(NUMBER_REGEX)[0]),
    condition: instruction[1] !== undefined ? (instruction[1].includes(' < ') ? '<' : '>') : undefined,
    conditionValue: instruction[1] !== undefined ? Number.parseInt(instruction[1].match(NUMBER_REGEX)[0]) : undefined,
  }
})

let result = 2026
for (const instruction of INSTRUCTIONS) {
  if (instruction.condition !== undefined) {
    if (instruction.condition === '>') {
      if (result <= instruction.conditionValue) {
        continue
      }
    } else {
      if (result >= instruction.conditionValue) {
        continue
      }
    }
  }

  if (instruction.op === '+') {
    result += instruction.value
  } else {
    result = instruction.value - result
  }
}

console.log(result)
