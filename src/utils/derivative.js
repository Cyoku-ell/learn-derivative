
function formatNumber(number) {
  return Number(number.toFixed(10)).toString()
}

// Mengubah satu suku menjadi format matematika
function formatTerm(coefficient, exponent) {
  if (coefficient === 0) return ''

  const sign = coefficient < 0 ? '-' : ''
  const absCoefficient = Math.abs(coefficient)

  if (exponent === 0) {
    return sign + formatNumber(absCoefficient)
  }

  const coefficientText =
    absCoefficient === 1 ? '' : formatNumber(absCoefficient)

  const variableText =
    exponent === 1 ? 'x' : `x^${exponent}`

  return sign + coefficientText + variableText
}

// Menggabungkan semua suku menjadi fungsi
function formatPolynomial(terms) {
  const formattedTerms = terms
    .map((term) => formatTerm(term.coefficient, term.exponent))
    .filter(Boolean)

  if (formattedTerms.length === 0) return '0'

  return formattedTerms.reduce((result, term, index) => {
    if (index === 0) return term

    if (term.startsWith('-')) {
      return `${result} - ${term.slice(1)}`
    }

    return `${result} + ${term}`
  }, '')
}

// Membaca input fungsi polinomial
function parsePolynomial(expression) {
  const input = expression.replace(/\s+/g, '')

  if (!input) {
    throw new Error('Masukkan fungsi terlebih dahulu.')
  }

  const regex =
    /([+-]?)(?:(\d*\.?\d*)x(?:\^(\d+))?|(\d*\.?\d+))/g

  const terms = []
  let match
  let parsedExpression = ''

  while ((match = regex.exec(input)) !== null) {
    const [fullMatch, sign, coefficientText, powerText, constantText] =
      match

    parsedExpression += fullMatch

    const multiplier = sign === '-' ? -1 : 1

    if (coefficientText !== undefined) {
      const coefficient =
        coefficientText === '' ? 1 : Number(coefficientText)

      const exponent = powerText === undefined ? 1 : Number(powerText)

      terms.push({
        coefficient: multiplier * coefficient,
        exponent,
      })
    } else {
      terms.push({
        coefficient: multiplier * Number(constantText),
        exponent: 0,
      })
    }
  }

  if (parsedExpression !== input || terms.length === 0) {
    throw new Error(
      'Format fungsi tidak valid. Gunakan bentuk seperti 3x^2 + 6x + 5.'
    )
  }

  return terms
}

// Menghitung turunan dan menghasilkan langkah pengerjaan
export function calculateDerivative(expression) {
  const originalTerms = parsePolynomial(expression)

  const derivativeTerms = []
  const steps = []

  originalTerms.forEach((term) => {
    const { coefficient, exponent } = term

    if (exponent === 0) {
      steps.push({
        original: formatTerm(coefficient, exponent),
        explanation: 'Turunan konstanta selalu bernilai 0.',
        result: '0',
      })

      return
    }

    const newCoefficient = coefficient * exponent
    const newExponent = exponent - 1

    const result = {
      coefficient: newCoefficient,
      exponent: newExponent,
    }

    derivativeTerms.push(result)

    steps.push({
      original: formatTerm(coefficient, exponent),
      explanation:
        `Kalikan ${formatNumber(coefficient)} dengan pangkat ${exponent}, lalu kurangi pangkat dengan 1.`,
      calculation:
        `${formatNumber(coefficient)} × ${exponent} = ${formatNumber(newCoefficient)}`,
      result: formatTerm(newCoefficient, newExponent),
    })
  })

  return {
    original: formatPolynomial(originalTerms),
    derivative: formatPolynomial(derivativeTerms),
    steps,
  }
}
