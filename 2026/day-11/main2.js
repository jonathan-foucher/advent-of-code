import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const NUMBER_REGEX = /(\d+|-\d+)/g

const INSTRUCTIONS = readFile(FILE_NAME)
  .map((line) => {
    const instruction = line.split(' if ')
    return {
      op: instruction[0].includes(' + ') ? '+' : '-',
      value: Number.parseInt(instruction[0].match(NUMBER_REGEX)[0]),
      condition: instruction[1] !== undefined ? (instruction[1].includes(' < ') ? '<' : '>') : undefined,
      conditionValue: instruction[1] !== undefined ? Number.parseInt(instruction[1].match(NUMBER_REGEX)[0]) : undefined,
    }
  })
  .toReversed()

const getCommonRange = (rangeA, rangeB) => {
  const min = Math.max(rangeA[0], rangeB[0])
  const max = Math.min(rangeA[1], rangeB[1])
  if (max < min) {
    return null
  }
  return [min, max]
}

let possibilities = [[2026, 2026]]
for (const instruction of INSTRUCTIONS) {
  let newPossibilities = []
  if (instruction.condition === undefined) {
    if (instruction.op === '+') {
      possibilities = possibilities.map((range) => range.map((acc) => acc - instruction.value))
    } else {
      possibilities = possibilities.map((range) =>
        range.map((acc) => instruction.value - acc).toSorted((a, b) => a - b)
      )
    }
  } else {
    if (instruction.condition === '>') {
      if (instruction.op === '+') {
        for (let i = 0; i < possibilities.length; i++) {
          const commonRange = getCommonRange(possibilities[i], [Number.MIN_SAFE_INTEGER, instruction.conditionValue])
          if (commonRange !== null) {
            newPossibilities.push(commonRange)
          }

          const newRange = possibilities[i].map((acc) => acc - instruction.value)
          const commonRange2 = getCommonRange(newRange, [instruction.conditionValue + 1, Number.MAX_SAFE_INTEGER])
          if (commonRange2 !== null) {
            newPossibilities.push(commonRange2)
          }
        }
      } else {
        for (let i = 0; i < possibilities.length; i++) {
          const commonRange = getCommonRange(possibilities[i], [Number.MIN_SAFE_INTEGER, instruction.conditionValue])
          if (commonRange !== null) {
            newPossibilities.push(commonRange)
          }

          const newRange = possibilities[i].map((acc) => instruction.value - acc).toSorted((a, b) => a - b)
          const commonRange2 = getCommonRange(newRange, [instruction.conditionValue + 1, Number.MAX_SAFE_INTEGER])
          if (commonRange2 !== null) {
            newPossibilities.push(commonRange2)
          }
        }
      }
    } else {
      if (instruction.op === '+') {
        for (let i = 0; i < possibilities.length; i++) {
          const commonRange = getCommonRange(possibilities[i], [instruction.conditionValue, Number.MAX_SAFE_INTEGER])
          if (commonRange !== null) {
            newPossibilities.push(commonRange)
          }

          const newRange = possibilities[i].map((acc) => acc - instruction.value)
          const commonRange2 = getCommonRange(newRange, [Number.MIN_SAFE_INTEGER, instruction.conditionValue - 1])
          if (commonRange2 !== null) {
            newPossibilities.push(commonRange2)
          }
        }
      } else {
        for (let i = 0; i < possibilities.length; i++) {
          const commonRange = getCommonRange(possibilities[i], [instruction.conditionValue, Number.MAX_SAFE_INTEGER])
          if (commonRange !== null) {
            newPossibilities.push(commonRange)
          }

          const newRange = possibilities[i].map((acc) => instruction.value - acc).toSorted((a, b) => a - b)
          const commonRange2 = getCommonRange(newRange, [Number.MIN_SAFE_INTEGER, instruction.conditionValue - 1])
          if (commonRange2 !== null) {
            newPossibilities.push(commonRange2)
          }
        }
      }
    }

    newPossibilities.sort((a, b) => a[0] - b[0])

    possibilities = []
    for (let i = 0; i < newPossibilities.length; i++) {
      const min = newPossibilities[i][0]
      let max = newPossibilities[i][1]
      while (i + 1 < newPossibilities.length && max + 1 >= newPossibilities[i + 1][0]) {
        i++
        max = newPossibilities[i][1]
      }
      possibilities.push([min, max])
    }
  }
}

const result = possibilities.reduce((acc, val) => acc + val[1] - val[0] + 1, 0)

console.log(result)
