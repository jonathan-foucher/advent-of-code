import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const program = readFile(FILE_NAME)[0]
  .split(',')
  .map((n) => Number.parseInt(n))

const ADD_OPCODE = '01'
const MULTIPLY_OPCODE = '02'
const WRITE_OPCODE = '03'
const READ_OPCODE = '04'
const END_OPCODE = '99'

const input = 1
let result

let i = 0
while (true) {
  const instruction = (program[i] + '').split('').toReversed()
  const opcode = (instruction[1] ?? '0') + instruction[0]

  const isImmediate1 = instruction[2] === '1'
  const isImmediate2 = instruction[3] === '1'

  const parameter1 = isImmediate1 ? program[i + 1] : program[program[i + 1]]
  const parameter2 = isImmediate2 ? program[i + 2] : program[program[i + 2]]

  if (opcode === ADD_OPCODE) {
    program[program[i + 3]] = parameter1 + parameter2
  } else if (opcode === MULTIPLY_OPCODE) {
    program[program[i + 3]] = parameter1 * parameter2
  } else if (opcode === WRITE_OPCODE) {
    program[program[i + 1]] = input
  } else if (opcode === READ_OPCODE) {
    result = parameter1
  } else if (opcode === END_OPCODE) {
    break
  } else {
    throw new Error(`Unkown opcode ${opcode}`)
  }

  i += [ADD_OPCODE, MULTIPLY_OPCODE].includes(opcode) ? 4 : 2
}

console.log(result)
