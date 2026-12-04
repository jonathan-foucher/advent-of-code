import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const barcodes = readFile(FILE_NAME)
  .map((line) => line)
  .map((barcode) => barcode.split(''))

let result = 0
for (const barcode of barcodes) {
  let instruction = []
  for (let i = 1; i <= barcode.length; i++) {
    instruction = barcode.slice(0, i)

    let cursor = 0
    for (let j = 0; j < barcode.length; j++) {
      if (instruction[cursor % instruction.length] === '?' && barcode[j] !== '?') {
        instruction[cursor % instruction.length] = barcode[j]
      }

      if (barcode[j] !== '?' && barcode[j] !== instruction[cursor % instruction.length]) {
        break
      }
      cursor++
    }

    if (cursor === barcode.length) {
      break
    }
  }
  result += instruction.length
}

console.log(result)
