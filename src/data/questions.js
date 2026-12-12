
const questions = [
  {
    id: 1,
    question: 'Berapakah turunan dari f(x) = x²?',
    options: ['x', '2x', 'x²', '2'],
    answer: 1,
    explanation: 'Gunakan aturan pangkat: xⁿ → n · xⁿ⁻¹. Jadi, turunan x² adalah 2x.'
  },
  {
    id: 2,
    question: 'Turunan dari f(x) = 5x³ adalah ...',
    options: ['5x²', '10x²', '15x²', '15x³'],
    answer: 2,
    explanation: 'Kalikan koefisien dengan pangkat: 5 × 3 = 15. Pangkat dikurangi 1, sehingga hasilnya 15x².'
  },
  {
    id: 3,
    question: 'Berapakah turunan dari f(x) = 7?',
    options: ['7', '1', '0', '7x'],
    answer: 2,
    explanation: 'Turunan dari konstanta selalu 0.'
  },
  {
    id: 4,
    question: 'Turunan dari f(x) = 3x² + 4x adalah ...',
    options: ['6x + 4', '3x + 4', '6x + 4x', '6x² + 4'],
    answer: 0,
    explanation: 'Turunan 3x² adalah 6x, sedangkan turunan 4x adalah 4. Hasilnya 6x + 4.'
  },
  {
    id: 5,
    question: 'Jika f(x) = 2x³ - 5x, maka f\'(x) adalah ...',
    options: ['6x² - 5', '6x² + 5', '2x² - 5', '6x³ - 5'],
    answer: 0,
    explanation: 'Turunan 2x³ adalah 6x² dan turunan -5x adalah -5.'
  },
  {
    id: 6,
    question: 'Jika f(x) = x² - 4x + 3, berapakah f\'(2)?',
    options: ['0', '2', '4', '8'],
    answer: 0,
    explanation: 'Turunannya adalah 2x - 4. Substitusikan x = 2: 2(2) - 4 = 0.'
  },
  {
    id: 7,
    question: 'Turunan dari f(x) = 4x⁴ adalah ...',
    options: ['4x³', '8x³', '16x³', '16x⁴'],
    answer: 2,
    explanation: 'Kalikan 4 dengan 4, lalu kurangi pangkat menjadi 3. Hasilnya 16x³.'
  },
  {
    id: 8,
    question: 'Jika f\'(x) bernilai positif pada suatu interval, maka fungsi tersebut ...',
    options: ['Selalu konstan', 'Naik', 'Turun', 'Tidak terdefinisi'],
    answer: 1,
    explanation: 'Jika f\'(x) > 0 pada suatu interval, fungsi mengalami kenaikan pada interval tersebut.'
  },
  {
    id: 9,
    question: 'Titik stasioner dapat dicari dengan cara ...',
    options: ['f(x) = 0', 'f\'(x) = 1', 'f\'(x) = 0', 'f\'\'(x) = 0'],
    answer: 2,
    explanation: 'Titik stasioner dicari dengan menyelesaikan persamaan turunan pertama f\'(x) = 0.'
  },
  {
    id: 10,
    question: 'Turunan dari f(x) = 6x² - 3x + 8 adalah ...',
    options: ['12x - 3', '12x + 3', '6x - 3', '12x² - 3'],
    answer: 0,
    explanation: 'Turunan 6x² adalah 12x, turunan -3x adalah -3, dan konstanta 8 menjadi 0.'
  }
]

export default questions
