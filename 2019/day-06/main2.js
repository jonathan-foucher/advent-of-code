import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const SANTA = 'SAN'
const YOU = 'YOU'

const parentByObject = readFile(FILE_NAME)
  .map((line) => line)
  .reduce((objects, orbit) => {
    const [parent, child] = orbit.split(')')
    objects.set(child, parent)
    return objects
  }, new Map())

const getOrderedParents = (child, parents = []) => {
  const parent = parentByObject.get(child)

  if (parent === undefined) {
    return parents
  }
  return getOrderedParents(parent, [...parents, parent])
}

const santaParents = getOrderedParents(SANTA)
const youParents = getOrderedParents(YOU)

let result
mainloop: for (const [i, santaParent] of santaParents.entries()) {
  for (const [j, youParent] of youParents.entries()) {
    if (santaParent === youParent) {
      result = i + j
      break mainloop
    }
  }
}

console.log(result)
