import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME)

const REGEX = /^Room "(?<name>.)":$/
const N_LEVELS = 9
const FIRST_ROOM = 'T'
const ROOMS = new Map()

for (let i = 0; i < lines.length; i++) {
  const name = REGEX.exec(lines[i])?.groups['name']
  i += 2

  const recursive = []
  while (lines[i] !== '') {
    recursive.push(lines[i].split(''))
    i++
  }
  i++

  const mundane = []
  while (lines[i] !== '' && lines[i] !== undefined) {
    mundane.push(lines[i].split(''))
    i++
  }
  i++

  ROOMS.set(name, { recursive, mundane, levels: [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}] })
}

const ROOM_SIZE = [...ROOMS][0][1].recursive[0].length

const DIRECTIONS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]
const getShortestDistancesMundane = (room, xStart, yStart) => {
  const visited = new Map()
  if (room[yStart][xStart] !== '.') {
    return visited
  }

  const queue = [[xStart, yStart, 0]]
  while (queue.length > 0) {
    const [x, y, d] = queue.shift()
    const key = `${x},${y}`
    visited.set(key, d)

    for (const direction of DIRECTIONS) {
      const newX = x + direction[0]
      const newY = y + direction[1]
      const newKey = `${newX},${newY}`
      if (room[newY] !== undefined && room[newY][newX] === '.') {
        if (!visited.has(newKey) || visited.get(newKey) > d + 1) {
          queue.push([newX, newY, d + 1])
        }
      }
    }
  }
  return visited
}

const LEFT_ENTRY = {
  name: 'LEFT',
  reversed: 'RIGHT',
  x: 0,
  y: Math.ceil(ROOM_SIZE / 2) - 1,
  deltaX: -1,
  deltaY: 0,
}
const UP_ENTRY = {
  name: 'UP',
  reversed: 'DOWN',
  x: Math.ceil(ROOM_SIZE / 2) - 1,
  y: 0,
  deltaX: 0,
  deltaY: -1,
}
const RIGHT_ENTRY = {
  name: 'RIGHT',
  reversed: 'LEFT',
  x: ROOM_SIZE - 1,
  y: Math.ceil(ROOM_SIZE / 2) - 1,
  deltaX: 1,
  deltaY: 0,
}
const DOWN_ENTRY = {
  name: 'DOWN',
  reversed: 'UP',
  x: Math.ceil(ROOM_SIZE / 2) - 1,
  y: ROOM_SIZE - 1,
  deltaX: 0,
  deltaY: 1,
}
const ENTRIES = [RIGHT_ENTRY, UP_ENTRY, DOWN_ENTRY, LEFT_ENTRY]
const getShortestDistancesRecursive = (room, xStart, yStart, entryStart, level) => {
  const visited = new Map()

  const queue = [[xStart, yStart, 0, entryStart]]
  while (queue.length > 0) {
    const [x, y, d, lastEntryName] = queue.shift()
    const key = `${x},${y},${lastEntryName}`
    if (visited.get(key) <= d) {
      continue
    }
    visited.set(key, d)

    for (const entry of ENTRIES) {
      if (lastEntryName === entry.name) {
        continue
      }

      const cost = ROOMS.get(room[y][x])?.levels[level][lastEntryName]?.[entry.name]
      if (cost !== undefined) {
        const newX = x + entry.deltaX
        const newY = y + entry.deltaY

        if (room[newY]?.[newX] !== undefined) {
          const newKey = `${newX},${newY},${entry.reversed}`
          if (!visited.has(newKey) || visited.get(newKey) > d + cost + 1) {
            queue.push([newX, newY, d + cost + 1, entry.reversed])
          }
        }
      }
    }
  }

  for (const [key, value] of visited) {
    const [x, y, lastEntryName] = key.split(',').map((value) => (isNaN(value) ? value : Number.parseInt(value)))
    if (x === xStart && y === yStart) {
      visited.delete(key)
      continue
    }

    const exit = ENTRIES.find((entry) => entry.x === x && entry.y === y)
    if (exit === undefined) {
      visited.delete(key)
      continue
    }

    const cost = ROOMS.get(room[y][x])?.levels[level][lastEntryName]?.[exit.name]
    if (cost === undefined) {
      visited.delete(key)
      continue
    }
    visited.set(key, value + cost)
  }
  return visited
}

for (const [, room] of ROOMS) {
  for (const entry of ENTRIES) {
    const distances = getShortestDistancesMundane(room.mundane, entry.x, entry.y)
    room.levels[0][entry.name] = {}

    for (const exit of ENTRIES) {
      const exitKey = `${exit.x},${exit.y}`
      if (exit.name === entry.name || !distances.has(exitKey)) {
        continue
      }
      room.levels[0][entry.name][exit.name] = distances.get(exitKey)
    }
  }
}

for (let n = 0; n < N_LEVELS; n++) {
  for (const [, room] of ROOMS) {
    for (const entry of ENTRIES) {
      const distances = getShortestDistancesRecursive(room.recursive, entry.x, entry.y, entry.name, n)

      const level = room.levels[n + 1]
      if (level[entry.name] === undefined) {
        level[entry.name] = {}
      }

      for (const [key, distance] of distances) {
        const [x, y] = key.split(',').map((value) => Number.parseInt(value))

        const exit = ENTRIES.find((e) => e.x === x && e.y === y)
        if (exit === undefined) {
          continue
        }

        const best = level[entry.name][exit.name]
        if (best === undefined || best > distance) {
          level[entry.name][exit.name] = distance
        }
      }
    }
  }
}

let result = Number.MAX_SAFE_INTEGER
for (const entry of ENTRIES) {
  for (const exit of ENTRIES) {
    if (entry.name === exit.name) {
      continue
    }

    const distance = ROOMS.get(FIRST_ROOM).levels[N_LEVELS]?.[entry.name]?.[exit.name]
    if (distance === undefined) {
      continue
    }

    if (result > distance) {
      result = distance
    }
  }
}

console.log(result)
