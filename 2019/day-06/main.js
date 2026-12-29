import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const CENTER_OF_MASS = 'COM'

const childrenByObject = readFile(FILE_NAME)
  .map((line) => line)
  .reduce((objects, orbit) => {
    const [parent, child] = orbit.split(')')

    const children = objects.get(parent)
    if (children === undefined) {
      objects.set(parent, [child])
    } else {
      children.push(child)
    }

    return objects
  }, new Map())

const countOrbits = (parent, deepness = 1) => {
  const children = childrenByObject.get(parent)

  if (children === undefined) {
    return 0
  }

  let subOrbitsCount = 0
  for (const child of children) {
    subOrbitsCount += countOrbits(child, deepness + 1)
  }

  return children.length * deepness + subOrbitsCount
}

const result = countOrbits(CENTER_OF_MASS)

console.log(result)
