import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const [min, max] = readFile(FILE_NAME)[0]
  .split('-')
  .map((n) => Number.parseInt(n))

let result = 0
mainloop: for (let i = min; i < max; i++) {
  const numbers = (i + '').split('').map((n) => Number.parseInt(n))
  let hasDouble = false
  for (let j = 0; j < 5; j++) {
    if (numbers[j] === numbers[j + 1]) {
      hasDouble = true
    } else if (numbers[j] > numbers[j + 1]) {
      continue mainloop
    }
  }

  if (hasDouble) {
    result++
  }
}

console.log(result)
