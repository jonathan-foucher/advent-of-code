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
const RELATIVE_OPCODE = '09'
const END_OPCODE = '99'

const IMMEDIATE_MODE = '1'
const RELATIVE_MODE = '2'

const OPCODE_SHIFTS = {}
OPCODE_SHIFTS[ADD_OPCODE] = 4
OPCODE_SHIFTS[MULTIPLY_OPCODE] = 4
OPCODE_SHIFTS[WRITE_OPCODE] = 2
OPCODE_SHIFTS[READ_OPCODE] = 2
OPCODE_SHIFTS[JUMP_IF_TRUE_OPCODE] = 3
OPCODE_SHIFTS[JUMP_IF_FALSE_OPCODE] = 3
OPCODE_SHIFTS[LESS_THAN_OPCODE] = 4
OPCODE_SHIFTS[EQUALS_OPCODE] = 4
OPCODE_SHIFTS[RELATIVE_OPCODE] = 2

const runProgram = (computer, input) => {
  const program = computer.program

  let i = computer.i,
    relativeBase = computer.relativeBase
  const output = []
  while (true) {
    const instruction = (program[i] + '').split('').toReversed()
    const opcode = (instruction[1] ?? '0') + instruction[0]

    let parameter1, parameter2

    if (instruction[2] === IMMEDIATE_MODE) {
      parameter1 = program[i + 1]
    } else if (instruction[2] === RELATIVE_MODE) {
      parameter1 = program[relativeBase + program[i + 1]] ?? 0
    } else {
      parameter1 = program[program[i + 1]] ?? 0
    }

    if (instruction[3] === IMMEDIATE_MODE) {
      parameter2 = program[i + 2]
    } else if (instruction[3] === RELATIVE_MODE) {
      parameter2 = program[relativeBase + program[i + 2]] ?? 0
    } else {
      parameter2 = program[program[i + 2]] ?? 0
    }

    if (opcode === ADD_OPCODE) {
      const value = parameter1 + parameter2
      if (instruction[4] === RELATIVE_MODE) {
        program[relativeBase + program[i + 3]] = value
      } else {
        program[program[i + 3]] = value
      }
    } else if (opcode === MULTIPLY_OPCODE) {
      const value = parameter1 * parameter2
      if (instruction[4] === RELATIVE_MODE) {
        program[relativeBase + program[i + 3]] = value
      } else {
        program[program[i + 3]] = value
      }
    } else if (opcode === WRITE_OPCODE) {
      if (instruction[2] === RELATIVE_MODE) {
        program[relativeBase + program[i + 1]] = input
      } else {
        program[program[i + 1]] = input
      }
    } else if (opcode === READ_OPCODE) {
      output.push(parameter1)
      if (output.length === 2) {
        computer.i = i + OPCODE_SHIFTS[READ_OPCODE]
        computer.relativeBase = relativeBase
        return output
      }
    } else if (opcode === JUMP_IF_TRUE_OPCODE) {
      if (parameter1 !== 0) {
        i = parameter2 - OPCODE_SHIFTS[opcode]
      }
    } else if (opcode === JUMP_IF_FALSE_OPCODE) {
      if (parameter1 === 0) {
        i = parameter2 - OPCODE_SHIFTS[opcode]
      }
    } else if (opcode === LESS_THAN_OPCODE) {
      const value = parameter1 < parameter2 ? 1 : 0
      if (instruction[4] === RELATIVE_MODE) {
        program[relativeBase + program[i + 3]] = value
      } else {
        program[program[i + 3]] = value
      }
    } else if (opcode === EQUALS_OPCODE) {
      const value = parameter1 === parameter2 ? 1 : 0
      if (instruction[4] === RELATIVE_MODE) {
        program[relativeBase + program[i + 3]] = value
      } else {
        program[program[i + 3]] = value
      }
    } else if (opcode === RELATIVE_OPCODE) {
      relativeBase = relativeBase + parameter1
    } else if (opcode === END_OPCODE) {
      computer.halted = 1
      return []
    } else {
      throw new Error(`Unkown opcode ${opcode}`)
    }

    i += OPCODE_SHIFTS[opcode]
  }
}

const DIRECTIONS = [
  [0, 1],
  [-1, 0],
  [0, -1],
  [1, 0],
]

const computer = {
  program: PROGRAM,
  i: 0,
  relativeBase: 0,
  halted: false,
}

const colorByPosition = new Map()
colorByPosition.set('0,0', 1)

let direction = 0,
  x = 0,
  y = 0
while (true) {
  const key = `${x},${y}`
  const [outputColor, outputDir] = runProgram(computer, colorByPosition.get(key) ?? 0)
  if (computer.halted) {
    break
  }
  colorByPosition.set(key, outputColor)

  direction = (direction + (outputDir === 0 ? 1 : 3)) % 4
  const [dx, dy] = DIRECTIONS[direction]
  x += dx
  y += dy
}

const panels = [...colorByPosition].map(([key]) => key.split(',').map((n) => Number.parseInt(n)))

const xValues = panels.map(([x]) => x)
const xMin = Math.min(...xValues)
const xMax = Math.max(...xValues)

const yValues = panels.map(([, y]) => y)
const yMin = Math.min(...yValues)
const yMax = Math.max(...yValues)

for (let y = yMax; y >= yMin; y--) {
  const colors = []
  for (let x = xMin; x <= xMax; x++) {
    const key = `${x},${y}`
    const color = (colorByPosition.get(key) ?? 0) === 1 ? '#' : ' '
    colors.push(color)
  }
  console.log(colors.join(''))
}
