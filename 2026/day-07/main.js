import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const POINTS = readFile(FILE_NAME).map((line) => {
  if (line.includes(' is at ')) {
    const values = line.split(' is at ')
    return {
      value: values[0],
      x: Number.parseInt(values[1].split(',')[0]),
      y: Number.parseInt(values[1].split(',')[1]),
    }
  } else if (line.includes(' from ')) {
    const value = line.split(' is ')[0]
    const deltaPointValues = line.split(' is ')[1]
    return {
      value,
      deltaPoint: deltaPointValues.split(' from ')[1],
      deltaX: Number.parseInt(deltaPointValues.split(' from ')[0].split(',')[0]),
      deltaY: Number.parseInt(deltaPointValues.split(' from ')[0].split(',')[1]),
    }
  } else {
    return {
      value: line.split(' is between ')[0],
      betweenA: line.split(' is between ')[1].split(' and ')[0],
      betweenB: line.split(' is between ')[1].split(' and ')[1],
    }
  }
})

let result
const SHOVEL = POINTS.find((point) => point.value === 'SHOVEL')
while (true) {
  for (const point of POINTS) {
    if (point.x !== undefined) {
      continue
    }

    if (point.deltaPoint !== undefined) {
      const deltaPoint = POINTS.find((p) => p.value === point.deltaPoint)

      if (deltaPoint?.x === undefined) {
        continue
      }

      point.x = deltaPoint.x + point.deltaX
      point.y = deltaPoint.y + point.deltaY
    } else {
      const pointA = POINTS.find((p) => p.value === point.betweenA)
      const pointB = POINTS.find((p) => p.value === point.betweenB)

      if (pointA?.x === undefined || pointB?.x === undefined) {
        continue
      }

      point.x = pointA.x + (pointB.x - pointA.x) / 2
      point.y = pointA.y + (pointB.y - pointA.y) / 2
    }
  }

  if (SHOVEL.x !== undefined) {
    result = `${SHOVEL.x},${SHOVEL.y}`
    break
  }
}

console.log(result)
