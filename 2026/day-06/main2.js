import { readFile } from '../../utils/file-utils.js'

const isExample = false
const FILE_NAME = isExample ? 'input/example.txt' : 'input/input.txt'

const KNOWN_POSITIONS = isExample
  ? [
      { id: 1, x: 11, y: 20 },
      { id: 2, x: 10, y: 22 },
      { id: 3, x: 12, y: 20 },
    ]
  : [
      { id: 1, x: 47, y: 30 },
      { id: 2, x: 29, y: 59 },
      { id: 3, x: 56, y: 35 },
    ]

const TARGET_LIGHT_ID = isExample ? 7 : 2026

const LIGHTS = new Map()

readFile(FILE_NAME).map((line) => {
  const id = Number.parseInt(line.split('-')[0])
  const connectionIds = line
    .split('-')[1]
    .split(',')
    .map((id) => Number.parseInt(id))

  LIGHTS.set(id, { id, connectionIds })
})

for (const light of LIGHTS.values()) {
  for (const connectionId of light.connectionIds) {
    const subConnectionIds = LIGHTS.get(connectionId)?.connectionIds

    if (subConnectionIds === undefined) {
      LIGHTS.set(connectionId, { id: connectionId, connectionIds: [light.id] })
    } else if (!subConnectionIds.includes(light.id)) {
      subConnectionIds.push(light.id)
    }
  }
}

const GRID_SIZE = Math.sqrt(LIGHTS.size)

const findMapCornerId = (LIGHTS) => {
  for (const light of LIGHTS.values()) {
    if (light.connectionIds.length === 2) {
      return light
    }
  }
}

let nextLight = findMapCornerId(LIGHTS)
const positionSetIds = new Set()
for (let x = 0; x < GRID_SIZE; x++) {
  nextLight.x = x
  nextLight.y = 0
  positionSetIds.add(nextLight.id)

  nextLight = nextLight.connectionIds
    .filter((connectionId) => !positionSetIds.has(connectionId))
    .map((connectionId) => LIGHTS.get(connectionId))
    .find((connection) => connection.connectionIds.length < 4)
}

for (let y = 1; y < GRID_SIZE; y++) {
  const nextRow = [...LIGHTS.values()]
    .filter((light) => !positionSetIds.has(light.id))
    .filter((light) => light.connectionIds.some((connectionId) => positionSetIds.has(connectionId)))
    .sort((a, b) => {
      const aX = LIGHTS.get(a.connectionIds.find((connectionId) => positionSetIds.has(connectionId))).x
      const bX = LIGHTS.get(b.connectionIds.find((connectionId) => positionSetIds.has(connectionId))).x
      return aX - bX
    })

  let x = 0
  for (const light of nextRow) {
    light.x = x++
    light.y = y
    positionSetIds.add(light.id)
  }
}

const getAllPossibilities = (id, x, y) => {
  const deltaX = Math.abs(LIGHTS.get(id).x - LIGHTS.get(TARGET_LIGHT_ID).x)
  const deltaY = Math.abs(LIGHTS.get(id).y - LIGHTS.get(TARGET_LIGHT_ID).y)
  const possibilities = new Set()

  for (const coeff of [
    { x: 1, y: 1 },
    { x: -1, y: 1 },
    { x: 1, y: -1 },
    { x: -1, y: -1 },
  ]) {
    possibilities.add(`${x + deltaX * coeff.x},${y + deltaY * coeff.y}`)
    possibilities.add(`${x + deltaY * coeff.x},${y + deltaX * coeff.y}`)
  }
  return possibilities
}

const suppositions = []
for (const knownPosition of KNOWN_POSITIONS) {
  suppositions.push(getAllPossibilities(knownPosition.id, knownPosition.x, knownPosition.y))
}
const result = [...suppositions[0]].find((possibility) =>
  suppositions.every((possibilities) => possibilities.has(possibility))
)

console.log(result)
