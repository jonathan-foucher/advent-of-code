import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME).map((line) => line.split(''))
const HEIGHT = lines.length + 2
const WIDTH = lines[0].length + 2
const M = 1000

const PIPES = {
  FREE: 46, // .
  WALL: 35, // #
  DU: 124, // |
  LR: 45, // -
  RU: 76, // L
  LU: 74, // J
  DR: 70, // F
  DL: 55, // 7
}

const TILES = new Uint8Array(M * HEIGHT).fill(PIPES.WALL)
for (let y = 1; y < HEIGHT - 1; y++) {
  for (let x = 1; x < WIDTH - 1; x++) {
    const key = x + y * M
    let value = lines[y - 1][x - 1].charCodeAt(0)
    TILES[key] = value
  }
}

const TARGET_LENGTH = [...TILES.values()].filter((v) => v !== PIPES.WALL).length

const searchTileValue = (x, y, updatedList = []) => {
  const key = x + y * M
  const value = TILES[key]
  if (value === undefined || value !== PIPES.FREE) {
    return updatedList
  }

  const right = TILES[x + 1 + y * M]
  const left = TILES[x - 1 + y * M]
  const up = TILES[x + (y - 1) * M]
  const down = TILES[x + (y + 1) * M]

  const isRight = right === PIPES.FREE ? undefined : [PIPES.LR, PIPES.LU, PIPES.DL].includes(right)
  const isLeft = left === PIPES.FREE ? undefined : [PIPES.LR, PIPES.RU, PIPES.DR].includes(left)
  const isUp = up === PIPES.FREE ? undefined : [PIPES.DU, PIPES.DL, PIPES.DR].includes(up)
  const isDown = down === PIPES.FREE ? undefined : [PIPES.DU, PIPES.LU, PIPES.RU].includes(down)

  let newValue
  if ((isRight === true && isLeft === true) || (isDown === false && isUp === false)) {
    newValue = PIPES.LR
  } else if ((isDown === true && isUp === true) || (isLeft === false && isRight === false)) {
    newValue = PIPES.DU
  } else if ((isLeft === true && isDown === true) || (isRight === false && isUp === false)) {
    newValue = PIPES.DL
  } else if ((isRight === true && isUp === true) || (isLeft === false && isDown === false)) {
    newValue = PIPES.RU
  } else if ((isRight === true && isDown === true) || (isLeft === false && isUp === false)) {
    newValue = PIPES.DR
  } else if ((isLeft === true && isUp === true) || (isRight === false && isDown === false)) {
    newValue = PIPES.LU
  }

  if (newValue !== undefined) {
    updatedList.push(key)
    TILES[key] = newValue

    searchTileValue(x + 1, y, updatedList)
    searchTileValue(x - 1, y, updatedList)
    searchTileValue(x, y + 1, updatedList)
    searchTileValue(x, y - 1, updatedList)
  }
  return updatedList
}

for (let y = 1; y < HEIGHT - 1; y++) {
  for (let x = 1; x < WIDTH - 1; x++) {
    searchTileValue(x, y)
  }
}

const getPossibilities = (x, y) => {
  const possibilities = new Set([PIPES.DU, PIPES.LR, PIPES.RU, PIPES.DR, PIPES.DL, PIPES.LU])

  const right = TILES[x + 1 + y * M]
  const left = TILES[x - 1 + y * M]
  const up = TILES[x + (y - 1) * M]
  const down = TILES[x + (y + 1) * M]

  const isNotRight = right === PIPES.DU || right === PIPES.DR || right === PIPES.RU
  const isNotLeft = left === PIPES.DU || left === PIPES.LU || left === PIPES.DL
  const isNotUp = up === PIPES.LR || up === PIPES.RU || up === PIPES.LU
  const isNotDown = down === PIPES.LR || down === PIPES.DL || down === PIPES.DR

  if (isNotRight) {
    possibilities.delete(PIPES.LR)
    possibilities.delete(PIPES.RU)
    possibilities.delete(PIPES.DR)
  }

  if (isNotLeft) {
    possibilities.delete(PIPES.LR)
    possibilities.delete(PIPES.DL)
    possibilities.delete(PIPES.LU)
  }

  if (isNotUp) {
    possibilities.delete(PIPES.DU)
    possibilities.delete(PIPES.RU)
    possibilities.delete(PIPES.LU)
  }

  if (isNotDown) {
    possibilities.delete(PIPES.DU)
    possibilities.delete(PIPES.DL)
    possibilities.delete(PIPES.DR)
  }

  const isRight = right === PIPES.LU || right === PIPES.LR || right === PIPES.DL
  const isLeft = left === PIPES.RU || left === PIPES.LR || left === PIPES.DR
  const isUp = up === PIPES.DR || up === PIPES.DL || up === PIPES.DU
  const isDown = down === PIPES.LU || down === PIPES.RU || down === PIPES.DU

  if (isRight) {
    possibilities.delete(PIPES.LU)
    possibilities.delete(PIPES.DU)
    possibilities.delete(PIPES.DL)
  }

  if (isLeft) {
    possibilities.delete(PIPES.RU)
    possibilities.delete(PIPES.DR)
    possibilities.delete(PIPES.DU)
  }

  if (isUp) {
    possibilities.delete(PIPES.LR)
    possibilities.delete(PIPES.DL)
    possibilities.delete(PIPES.DR)
  }

  if (isDown) {
    possibilities.delete(PIPES.LR)
    possibilities.delete(PIPES.LU)
    possibilities.delete(PIPES.RU)
  }

  return possibilities
}

const isUnknownTileValid = (x, y) => {
  const right = TILES[x + 1 + y * M]
  const left = TILES[x - 1 + y * M]
  const up = TILES[x + (y - 1) * M]
  const down = TILES[x + (y + 1) * M]

  const isRight = right === PIPES.FREE ? undefined : right === PIPES.LR || right === PIPES.LU || right === PIPES.DL
  const isLeft = left === PIPES.FREE ? undefined : left === PIPES.LR || left === PIPES.RU || left === PIPES.DR
  const isUp = up === PIPES.FREE ? undefined : up === PIPES.DU || up === PIPES.DL || up === PIPES.DR
  const isDown = down === PIPES.FREE ? undefined : down === PIPES.DU || down === PIPES.LU || down === PIPES.RU

  const countRight = isRight ? 1 : 0
  const countLeft = isLeft ? 1 : 0
  const countUp = isUp ? 1 : 0
  const countDown = isDown ? 1 : 0

  if (countRight + countLeft + countUp + countDown > 2) {
    return false
  }

  const countNotRight = isRight === false ? 1 : 0
  const countNotLeft = isLeft === false ? 1 : 0
  const countNotUp = isUp === false ? 1 : 0
  const countNotDown = isDown === false ? 1 : 0

  if (countNotRight + countNotLeft + countNotUp + countNotDown > 2) {
    return false
  }
  return true
}

const checkNextCellsValid = (x, y) => {
  const cells = [
    [x + 1, y],
    [x - 1, y],
    [x, y + 1],
    [x, y - 1],
  ]

  for (const [xNew, yNew] of cells) {
    const value = TILES[xNew + yNew * M]
    if (value === PIPES.FREE && !isUnknownTileValid(xNew, yNew)) {
      return false
    }
  }
  return true
}

const getLoopLength = (tilesToCheck) => {
  const visited = new Set()
  for (const tile of tilesToCheck) {
    if (visited.has(tile)) {
      continue
    }

    let x = tile % M
    let y = (tile - x) / M
    let prevX, prevY
    let key = tile
    let value = TILES[key]

    const loop = new Set()
    while (value !== PIPES.FREE) {
      if (loop.has(key)) {
        return loop.size
      }
      loop.add(key)
      visited.add(key)

      switch (value) {
        case PIPES.DU:
          if (prevY !== y - 1) {
            prevY = y
            prevX = x
            y = y - 1
          } else {
            prevY = y
            prevX = x
            y = y + 1
          }
          break
        case PIPES.LR:
          if (prevX !== x - 1) {
            prevY = y
            prevX = x
            x = x - 1
          } else {
            prevY = y
            prevX = x
            x = x + 1
          }
          break
        case PIPES.DR:
          if (prevY !== y + 1) {
            prevY = y
            prevX = x
            y = y + 1
          } else {
            prevY = y
            prevX = x
            x = x + 1
          }
          break
        case PIPES.DL:
          if (prevY !== y + 1) {
            prevY = y
            prevX = x
            y = y + 1
          } else {
            prevY = y
            prevX = x
            x = x - 1
          }
          break
        case PIPES.RU:
          if (prevY !== y - 1) {
            prevY = y
            prevX = x
            y = y - 1
          } else {
            prevY = y
            prevX = x
            x = x + 1
          }
          break
        case PIPES.LU:
          if (prevY !== y - 1) {
            prevY = y
            prevX = x
            y = y - 1
          } else {
            prevY = y
            prevX = x
            x = x - 1
          }
          break
      }
      key = x + y * M
      value = TILES[key]
    }
  }

  return Number.MAX_SAFE_INTEGER
}

const calculateMissingTiles = (n = 0) => {
  let SUPPOSITIONS = []
  mainloop: for (let y = 1; y < HEIGHT - 1; y++) {
    for (let x = 1; x < WIDTH - 1; x++) {
      const key = x + y * M
      const value = TILES[key]

      if (value === PIPES.FREE) {
        const values = getPossibilities(x, y)
        if (values.length === 1) {
          SUPPOSITIONS = [{ x, y, values }]
          break mainloop
        }
        SUPPOSITIONS.push({ x, y, values })
      }
    }
  }

  if (0 === SUPPOSITIONS.length) {
    return getLoopLength([M + 1]) === TARGET_LENGTH
  }

  const { x, y, values } = SUPPOSITIONS.reduce((acc, val) => (val.values.length < acc.values.length ? val : acc))
  const key = x + y * M
  if (TILES[key] !== PIPES.FREE) {
    return calculateMissingTiles(n + 1)
  }

  const right = TILES[x + 1 + y * M]
  const left = TILES[x - 1 + y * M]
  const up = TILES[x + (y - 1) * M]
  const down = TILES[x + (y + 1) * M]

  const isRight = right === PIPES.FREE || right === PIPES.LR || right === PIPES.LU || right === PIPES.DL
  const isLeft = left === PIPES.FREE || left === PIPES.LR || left === PIPES.RU || left === PIPES.DR
  const isUp = up === PIPES.FREE || up === PIPES.DU || up === PIPES.DL || up === PIPES.DR
  const isDown = down === PIPES.FREE || down === PIPES.DU || down === PIPES.LU || down === PIPES.RU

  const isNotRight = right === PIPES.DU || right === PIPES.DR || right === PIPES.RU
  const isNotLeft = left === PIPES.DU || left === PIPES.LU || left === PIPES.DL
  const isNotUp = up === PIPES.LR || up === PIPES.RU || up === PIPES.LU
  const isNotDown = down === PIPES.LR || down === PIPES.DL || down === PIPES.DR

  for (const value of values) {
    if (value === PIPES.DU) {
      if (!isUp || !isDown || isNotUp || isNotDown) {
        continue
      }
    } else if (value === PIPES.LR) {
      if (!isLeft || !isRight || isNotLeft || isNotRight) {
        continue
      }
    } else if (value === PIPES.RU) {
      if (!isUp || !isRight || isNotUp || isNotRight) {
        continue
      }
    } else if (value === PIPES.DL) {
      if (!isLeft || !isDown || isNotLeft || isNotDown) {
        continue
      }
    } else if (value === PIPES.DR) {
      if (!isRight || !isDown || isNotRight || isNotDown) {
        continue
      }
    } else if (value === PIPES.LU) {
      if (!isUp || !isLeft || isNotUp || isNotLeft) {
        continue
      }
    }
    TILES[key] = value

    const updatedList = []
    searchTileValue(x - 1, y, updatedList)
    searchTileValue(x + 1, y, updatedList)
    searchTileValue(x, y - 1, updatedList)
    searchTileValue(x, y + 1, updatedList)

    if (getLoopLength(updatedList) < TARGET_LENGTH || !checkNextCellsValid(x, y)) {
      for (const updated of updatedList) {
        TILES[updated] = PIPES.FREE
      }
      continue
    }

    if (calculateMissingTiles(n + 1) === true) {
      return true
    }

    for (const updated of updatedList) {
      TILES[updated] = PIPES.FREE
    }
  }
  TILES[key] = PIPES.FREE
  return false
}

calculateMissingTiles()

const timeToPrint = new Map([
  [PIPES.DU, 2],
  [PIPES.LR, 3],
  [PIPES.DR, 5],
  [PIPES.DL, 7],
  [PIPES.RU, 11],
  [PIPES.LU, 13],
])
let result = 0
for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    const key = x + y * M
    const value = TILES[key]
    if (value !== PIPES.FREE && value !== PIPES.WALL) {
      result += (1 + y - 1 + (x - 1) * M) * timeToPrint.get(value)
    }
  }
}

console.log(result)
