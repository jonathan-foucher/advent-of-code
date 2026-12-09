import { readFile } from '../../utils/file-utils.js'
import { solveLinearSystem } from '../../utils/solver-gaussian-elimination-utils.js'

const FILE_NAME = 'input/input.txt'

const EQUATIONS = readFile(FILE_NAME).map((line) => {
  if (line.includes(' is at ')) {
    const values = line.split(' is at ')
    return {
      terms: [{ point: values[0], coef: 1 }],
      x: Number.parseInt(values[1].split(',')[0]),
      y: Number.parseInt(values[1].split(',')[1]),
    }
  } else if (line.includes(' from ')) {
    const point = line.split(' is ')[0]
    const deltaPointValues = line.split(' is ')[1]
    const deltaPoint = deltaPointValues.split(' from ')[1]
    return {
      terms: [
        { point, coef: 1 },
        { point: deltaPoint, coef: -1 },
      ],
      x: Number.parseInt(deltaPointValues.split(' from ')[0].split(',')[0]),
      y: Number.parseInt(deltaPointValues.split(' from ')[0].split(',')[1]),
    }
  } else {
    const point = line.split(' is between ')[0]
    const betweenA = line.split(' is between ')[1].split(' and ')[0]
    const betweenB = line.split(' is between ')[1].split(' and ')[1]
    return {
      terms: [
        { point, coef: 2 },
        { point: betweenA, coef: -1 },
        { point: betweenB, coef: -1 },
      ],
      x: 0,
      y: 0,
    }
  }
})

const solution = solveLinearSystem(EQUATIONS).get('X')
const result = `${Math.round(solution.x)},${Math.round(solution.y)}`

console.log(result)
