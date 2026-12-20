import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const [min, max] = readFile(FILE_NAME)[0]
  .split('-')
  .map((n) => Number.parseInt(n))

let result = 0
mainloop: for (let i = min; i < max; i++) {
  const numbers = (i + '').split('').map((n) => Number.parseInt(n))
  let hasDouble = false
  let sameCharCount = 1

  for (let j = 0; j < 5; j++) {
    if (numbers[j] > numbers[j + 1]) {
      continue mainloop
    } else {
      if (numbers[j] === numbers[j + 1]) {
        sameCharCount++
      } else {
        if (sameCharCount === 2) {
          hasDouble = true
        }
        sameCharCount = 1
      }
    }
  }

  if (hasDouble || sameCharCount === 2) {
    result++
  }
}

console.log(result)
