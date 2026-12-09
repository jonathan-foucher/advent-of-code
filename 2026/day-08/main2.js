import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const input = readFile(FILE_NAME)

const SEED = input[0].split('Seed: ')[1]
const PW_START = Number.parseInt(input[1].split('Password start: ')[1]) + 100000000000000
const PW_LENGTH = Number.parseInt(input[2].split('Password length: ')[1])

let result = ''
for (let i = 0; i < PW_LENGTH; i++) {
  let letterPosition = PW_START + i
  while (letterPosition > SEED.length) {
    let step = 0
    let end = SEED.length
    while (end < letterPosition) {
      step++
      end = end + step
    }

    letterPosition = step + end - letterPosition
  }

  result += SEED.charAt(letterPosition - 1)
}

console.log(result)
