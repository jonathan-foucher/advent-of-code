import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME).map((line) => line.split(''))

const HEIGHT = lines.length
const WIDTH = lines[0].length

const MAP = new Map()
for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    const key = `${x}-${y}`
    const value = lines[y][x]
    MAP.set(key, { x, y, value })
  }
}

const searchTileValue = (tile) => {
  if (tile === undefined || tile === null || tile.value !== '.') {
    return
  }

  const { x, y } = tile

  const rightTile = MAP.get(`${x + 1}-${y}`)
  const leftTile = MAP.get(`${x - 1}-${y}`)
  const upTile = MAP.get(`${x}-${y - 1}`)
  const downTile = MAP.get(`${x}-${y + 1}`)

  const rightValue = rightTile?.value ?? '#'
  const leftValue = leftTile?.value ?? '#'
  const upValue = upTile?.value ?? '#'
  const downValue = downTile?.value ?? '#'

  const isRight = rightValue === '.' ? undefined : ['-', 'J', '7'].includes(rightValue)
  const isLeft = leftValue === '.' ? undefined : ['-', 'L', 'F'].includes(leftValue)
  const isUp = upValue === '.' ? undefined : ['|', '7', 'F'].includes(upValue)
  const isDown = downValue === '.' ? undefined : ['|', 'J', 'L'].includes(downValue)

  if ((isRight === true && isLeft === true) || (isDown === false && isUp === false)) {
    tile.value = '-'
  } else if ((isDown === true && isUp === true) || (isLeft === false && isRight === false)) {
    tile.value = '|'
  } else if ((isLeft === true && isDown === true) || (isRight === false && isUp === false)) {
    tile.value = '7'
  } else if ((isRight === true && isUp === true) || (isLeft === false && isDown === false)) {
    tile.value = 'L'
  } else if ((isRight === true && isDown === true) || (isLeft === false && isUp === false)) {
    tile.value = 'F'
  } else if ((isLeft === true && isUp === true) || (isRight === false && isDown === false)) {
    tile.value = 'J'
  }

  if (tile.value !== '.') {
    searchTileValue(rightTile)
    searchTileValue(leftTile)
    searchTileValue(upTile)
    searchTileValue(downTile)
  }
}

for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    const key = `${x}-${y}`
    searchTileValue(MAP.get(key))
  }
}

const timeToPrint = new Map([
  ['|', 2],
  ['-', 3],
  ['F', 5],
  ['7', 7],
  ['L', 11],
  ['J', 13],
])
let result = 0
for (const [, tile] of MAP) {
  if (tile.value !== '.' && tile.value !== '#') {
    result += (1 + tile.y + tile.x * 1000) * timeToPrint.get(tile.value)
  }
}

console.log(result)
