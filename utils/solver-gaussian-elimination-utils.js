const EPSILON = 1e-9

export function solveLinearSystem(equations) {
  const names = [...new Set(equations.flatMap((equation) => equation.terms.map((term) => term.point)))]
  const indexOf = new Map(names.map((name, i) => [name, i]))
  const n = names.length

  const matrix = equations.map((equation) => {
    const row = new Array(n + 2).fill(0)
    for (const term of equation.terms) {
      row[indexOf.get(term.point)] += term.coef
    }
    row[n] = equation.x
    row[n + 1] = equation.y
    return row
  })

  const pivotRow = new Array(n).fill(-1)
  let nextRow = 0

  for (let column = 0; column < n && nextRow < matrix.length; column++) {
    let best = nextRow
    for (let i = nextRow + 1; i < matrix.length; i++) {
      if (Math.abs(matrix[i][column]) > Math.abs(matrix[best][column])) {
        best = i
      }
    }
    if (Math.abs(matrix[best][column]) < EPSILON) {
      continue
    }

    const swap = matrix[nextRow]
    matrix[nextRow] = matrix[best]
    matrix[best] = swap

    const pivot = matrix[nextRow]
    const pivotValue = pivot[column]
    for (let k = 0; k < n + 2; k++) {
      pivot[k] /= pivotValue
    }

    matrix.forEach((row, i) => {
      if (i === nextRow) {
        return
      }
      const factor = row[column]
      if (Math.abs(factor) < EPSILON) {
        return
      }
      for (let k = 0; k < n + 2; k++) {
        row[k] -= factor * pivot[k]
      }
    })

    pivotRow[column] = nextRow
    nextRow++
  }

  const solution = new Map()
  names.forEach((name, column) => {
    const row = pivotRow[column]
    if (row < 0) {
      return
    }

    for (let k = 0; k < n; k++) {
      if (k !== column && pivotRow[k] < 0 && Math.abs(matrix[row][k]) > EPSILON) {
        return
      }
    }

    solution.set(name, { x: matrix[row][n], y: matrix[row][n + 1] })
  })

  return solution
}
