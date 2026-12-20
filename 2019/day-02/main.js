import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const program = readFile(FILE_NAME)[0]
  .split(',')
  .map((n) => Number.parseInt(n))
program[1] = 12
program[2] = 2

const ADD_OPCODE = 1
const MULTIPLY_OPCODE = 2
const END_OPCODE = 99

let i = 0
while (program[i] !== END_OPCODE) {
  const opcode = program[i]
  const value1 = program[program[i + 1]]
  const value2 = program[program[i + 2]]

  let output
  if (opcode === ADD_OPCODE) {
    output = value1 + value2
  } else if (opcode === MULTIPLY_OPCODE) {
    output = value1 * value2
  } else {
    throw new Error('Unkown opcode')
  }
  program[program[i + 3]] = output

  i += 4
}

const result = program[0]

console.log(result)
