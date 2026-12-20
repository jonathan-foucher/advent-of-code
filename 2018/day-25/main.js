import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const POINTS = readFile(FILE_NAME).map((line) => line.split(',').map((n) => Number.parseInt(n)))
const CONSTELLATION_DISTANCE = 3

let constellations = []
for (let id = 0; id < POINTS.length; id++) {
  const point = POINTS[id]
  const constellation = [id]

  for (let nextId = id + 1; nextId < POINTS.length; nextId++) {
    const nextPoint = POINTS[nextId]

    const distance = point.map((position, i) => Math.abs(position - nextPoint[i])).reduce((sum, val) => sum + val, 0)

    if (distance <= CONSTELLATION_DISTANCE) {
      constellation.push(nextId)
    }
  }
  constellations.push(constellation)
}

let result
while (result !== constellations.length) {
  result = constellations.length

  constellations = constellations.reduce((merged, ids) => {
    for (const constellation of merged) {
      if (ids.some((id) => constellation.includes(id))) {
        constellation.push(...ids)
        return merged
      }
    }

    merged.push(ids)
    return merged
  }, [])
}

console.log(result)
