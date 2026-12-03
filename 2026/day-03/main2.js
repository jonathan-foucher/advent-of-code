import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const lines = readFile(FILE_NAME).map((line) => line.split(''))

const SIZE = lines.length

const TREES = []
const MAP_TREES = new Map()
let id = 0
for (let x = 0; x < SIZE; x++) {
  for (let y = 0; y < SIZE; y++) {
    if (lines[x][y] === '#') {
      const key = `${x}-${y}`
      const tree = { x, y, id: id++ }
      TREES.push(tree)
      MAP_TREES.set(key, tree)
    }
  }
}

let results = new Set()
for (const t1 of TREES) {
  for (const t2 of TREES) {
    if (t1.id === t2.id) {
      continue
    }
    for (const t3 of TREES) {
      if (t1.id === t3.id || t2.id === t3.id) {
        continue
      }

      const deltaX = t1.x - t2.x
      const deltaY = t1.y - t2.y

      const deltaX2 = t3.x - t2.x
      const deltaY2 = t3.y - t2.y

      if (deltaX * deltaX + deltaY * deltaY !== deltaX2 * deltaX2 + deltaY2 * deltaY2) {
        continue
      }
      if (deltaX * deltaX2 + deltaY * deltaY2 !== 0) {
        continue
      }

      const x4 = t1.x + t3.x - t2.x
      const y4 = t1.y + t3.y - t2.y
      const key = `${x4}-${y4}`

      const t4 = MAP_TREES.get(key)
      if (t4 !== undefined) {
        const key = [t1.id, t2.id, t3.id, t4.id].toSorted().join('_')
        results.add(key)
      }
    }
  }
}

console.log(results.size)
