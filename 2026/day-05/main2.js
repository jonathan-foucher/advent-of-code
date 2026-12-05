import { readFile } from '../../utils/file-utils.js'

const FILE_NAME = 'input/input.txt'

const BUTTONS = readFile(FILE_NAME)[0]
  .replaceAll('[', '')
  .replaceAll(']', '')
  .split(' ')
  .map((button) => {
    if (['bksp', 'oct'].includes(button)) {
      return { action: button }
    }

    if (button.includes('->')) {
      return { action: 'repl', A: Number.parseInt(button.split('->')[0]), B: Number.parseInt(button.split('->')[1]) }
    }

    if (button.includes('*')) {
      return { action: 'mult', A: Number.parseInt(button.replaceAll('*', '')) }
    }

    if (button.includes('/')) {
      return { action: 'div', A: Number.parseInt(button.replaceAll('/', '')) }
    }

    return { action: 'apd', A: Number.parseInt(button) }
  })

const pressButton = (screen, button) => {
  switch (button.action) {
    case 'apd': {
      return Number.parseInt(screen + '' + button.A)
    }
    case 'mult': {
      return screen * button.A
    }
    case 'div': {
      return Math.floor(screen / button.A)
    }
    case 'repl': {
      return Number.parseInt((screen + '').replaceAll(button.A, button.B))
    }
    case 'oct': {
      return Number.parseInt(screen.toString(8), 10)
    }
    case 'bksp': {
      const screenStr = screen + ''
      return screenStr.length === 1 ? 0 : Number.parseInt(screenStr.slice(0, screenStr.length - 1) ?? 0)
    }
  }
}

const results = new Set()

const nextButton = (screen, results) => {
  for (const b1 of BUTTONS) {
    const newScreen = pressButton(screen, b1)
    if (newScreen > 9999 || results.has(newScreen)) {
      continue
    }
    results.add(newScreen)
    nextButton(newScreen, results)
  }
}

nextButton(0, results)

const result = Array.from(results).reduce((acc, val) => acc + val, 0)
console.log(result)
