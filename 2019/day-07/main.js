import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const PROGRAM = readFile(FILE_NAME)[0]
  .split(',')
  .map((n) => Number.parseInt(n))

const ADD_OPCODE = '01'
const MULTIPLY_OPCODE = '02'
const WRITE_OPCODE = '03'
const READ_OPCODE = '04'
const JUMP_IF_TRUE_OPCODE = '05'
const JUMP_IF_FALSE_OPCODE = '06'
const LESS_THAN_OPCODE = '07'
const EQUALS_OPCODE = '08'
const END_OPCODE = '99'

const OPCODE_SHIFTS = {}
OPCODE_SHIFTS[ADD_OPCODE] = 4
OPCODE_SHIFTS[MULTIPLY_OPCODE] = 4
OPCODE_SHIFTS[WRITE_OPCODE] = 2
OPCODE_SHIFTS[READ_OPCODE] = 2
OPCODE_SHIFTS[JUMP_IF_TRUE_OPCODE] = 3
OPCODE_SHIFTS[JUMP_IF_FALSE_OPCODE] = 3
OPCODE_SHIFTS[LESS_THAN_OPCODE] = 4
OPCODE_SHIFTS[EQUALS_OPCODE] = 4

const NB_THRUSTERS = 5
const FIRST_INPUT_SIGNAL = 0

const runProgram = (thrusterSignal, inputSignal) => {
  const program = [...PROGRAM]

  let i = 0,
    output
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
      program[program[i + 1]] = i === 0 ? thrusterSignal : inputSignal
    } else if (opcode === READ_OPCODE) {
      output = parameter1
    } else if (opcode === JUMP_IF_TRUE_OPCODE) {
      if (parameter1 !== 0) {
        i = parameter2 - OPCODE_SHIFTS[opcode]
      }
    } else if (opcode === JUMP_IF_FALSE_OPCODE) {
      if (parameter1 === 0) {
        i = parameter2 - OPCODE_SHIFTS[opcode]
      }
    } else if (opcode === LESS_THAN_OPCODE) {
      program[program[i + 3]] = parameter1 < parameter2 ? 1 : 0
    } else if (opcode === EQUALS_OPCODE) {
      program[program[i + 3]] = parameter1 === parameter2 ? 1 : 0
    } else if (opcode === END_OPCODE) {
      break
    } else {
      throw new Error(`Unkown opcode ${opcode}`)
    }

    i += OPCODE_SHIFTS[opcode]
  }

  return output
}

const runThrusterPhases = (phases) => {
  let output = FIRST_INPUT_SIGNAL
  for (const phase of phases) {
    output = runProgram(phase, output)
  }
  return output
}

const getPossibilities = (possibility = []) => {
  if (possibility.length === NB_THRUSTERS) {
    return [possibility]
  }

  let possibilities = []
  for (let i = 0; i < NB_THRUSTERS; i++) {
    if (!possibility.includes(i)) {
      possibilities.push(...getPossibilities([...possibility, i]))
    }
  }

  return possibilities
}

const possibilities = getPossibilities()
let result = Number.MIN_SAFE_INTEGER
for (const possibility of possibilities) {
  const output = runThrusterPhases(possibility)
  if (output > result) {
    result = output
  }
}

console.log(result)
