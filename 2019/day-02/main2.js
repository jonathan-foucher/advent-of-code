import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const program = readFile(FILE_NAME)[0]
  .split(',')
  .map((n) => Number.parseInt(n))

const ADD_OPCODE = 1
const MULTIPLY_OPCODE = 2
const END_OPCODE = 99
const TARGET = 19690720
const MAX_LIMIT = 100

let noun, verb
mainloop: for (noun = 0; noun < MAX_LIMIT; noun++) {
  for (verb = 0; verb < MAX_LIMIT; verb++) {
    const currentProgram = [...program]
    currentProgram[1] = noun
    currentProgram[2] = verb

    let i = 0
    while (currentProgram[i] !== END_OPCODE) {
      const opcode = currentProgram[i]
      const value1 = currentProgram[currentProgram[i + 1]]
      const value2 = currentProgram[currentProgram[i + 2]]

      let output
      if (opcode === ADD_OPCODE) {
        output = value1 + value2
      } else if (opcode === MULTIPLY_OPCODE) {
        output = value1 * value2
      } else {
        throw new Error('Unkown opcode')
      }
      currentProgram[currentProgram[i + 3]] = output

      i += 4
    }

    if (currentProgram[0] === TARGET) {
      break mainloop
    }
  }
}

const result = 100 * noun + verb

console.log(result)
