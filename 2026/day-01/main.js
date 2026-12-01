import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const ids = readFile(FILE_NAME).map((line) => line)

const countArray = ids.reduce((acc, id) => {
  const foundItem = acc.find((item) => item.id === id)
  if (foundItem) {
    foundItem.count++
    return acc
  }

  const newItem = {
    id: id,
    count: 1,
  }
  acc.push(newItem)
  return acc
}, [])

countArray.sort((a, b) => b.count - a.count)

const result = countArray[0].id * countArray[1].id * countArray[2].id
console.log(result)
