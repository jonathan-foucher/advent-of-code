import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const LIGHTS = new Map()

readFile(FILE_NAME).map((line) => {
  const id = Number.parseInt(line.split('-')[0])
  const connectionIds = line
    .split('-')[1]
    .split(',')
    .map((id) => Number.parseInt(id))

  LIGHTS.set(id, connectionIds)
})

for (const [id, connectionIds] of LIGHTS) {
  for (const connectionId of connectionIds) {
    const subConnectionIds = LIGHTS.get(connectionId)

    if (subConnectionIds === undefined) {
      LIGHTS.set(connectionId, [id])
    } else if (!subConnectionIds.includes(id)) {
      subConnectionIds.push(id)
    }
  }
}

const GRID_SIZE = Math.sqrt(LIGHTS.size)

const findMapCornerId = (LIGHTS) => {
  for (const [id, connectionIds] of LIGHTS) {
    if (connectionIds.length === 2) {
      return id
    }
  }
}

const cornerId = findMapCornerId(LIGHTS)

const getMiddleId = (id, previousConnectionIds, depth) => {
  if (depth === 0) {
    return id
  }

  const newConnectionIds = LIGHTS.get(id).filter((newConnectionId) => !previousConnectionIds.includes(newConnectionId))

  const subConnectionIds1 = LIGHTS.get(newConnectionIds[0])
  const subConnectionIds2 = LIGHTS.get(newConnectionIds[1])

  const newId = subConnectionIds1.find(
    (subConnectionId) => subConnectionIds2.includes(subConnectionId) && subConnectionId !== id
  )

  return getMiddleId(newId, newConnectionIds, depth - 1)
}

const result = getMiddleId(cornerId, [], Math.floor(GRID_SIZE / 2))

console.log(result)
