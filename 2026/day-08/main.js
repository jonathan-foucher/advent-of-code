import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const input = readFile(FILE_NAME)

const SEED = input[0].split('Seed: ')[1]
const PW_START = Number.parseInt(input[1].split('Password start: ')[1])
const PW_LENGTH = Number.parseInt(input[2].split('Password length: ')[1])

let str = SEED
const REQUIRED_LENGTH = PW_START + PW_LENGTH
let step = 1
while (str.length < REQUIRED_LENGTH) {
  str += str
    .substring(step - 1, 2 * step - 1)
    .split('')
    .reverse()
    .join('')
  step++
}

const result = str.substring(PW_START - 1, PW_START + PW_LENGTH - 1)

console.log(result)
