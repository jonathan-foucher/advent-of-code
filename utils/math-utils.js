const shift = 2 ** 31

export const xor = (n2, n1) => {
  const n1h = Math.trunc(n1 / shift)
  const n2h = Math.trunc(n2 / shift)
  const n1l = n1 % shift
  const n2l = n2 % shift
  return shift * new Number(n1h ^ n2h) + new Number(n1l ^ n2l)
}

export const and = (n2, n1) => {
  const n1h = Math.trunc(n1 / shift)
  const n2h = Math.trunc(n2 / shift)
  const n1l = n1 % shift
  const n2l = n2 % shift
  return shift * new Number(n1h & n2h) + new Number(n1l & n2l)
}

export const or = (n2, n1) => {
  const n1h = Math.trunc(n1 / shift)
  const n2h = Math.trunc(n2 / shift)
  const n1l = n1 % shift
  const n2l = n2 % shift
  return shift * new Number(n1h | n2h) + new Number(n1l | n2l)
}

export const not = (n, nbBits = 0) => {
  return parseInt(
    n
      .toString(2)
      .padStart(nbBits, '0')
      .split('')
      .map((c) => (c === '1' ? 0 : 1))
      .join(''),
    2
  )
}

export const getGreatestCommonDivisor = (a, b) => {
  a = Math.abs(a)
  b = Math.abs(b)

  while (b !== 0) {
    ;[a, b] = [b, a % b]
  }
  return a
}

export const getLeastCommonMultipleFromList = (values) => {
  return values.reduce((lcm, value) => {
    if (lcm === 0 || value === 0) {
      return 0
    }

    const gcd = getGreatestCommonDivisor(lcm, value)
    return Math.abs((lcm / gcd) * value)
  }, 1)
}
