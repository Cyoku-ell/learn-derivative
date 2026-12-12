
const materials = [
  {
    id: 1,
    title: 'Pengertian Turunan',
    subtitle: 'Mengenal konsep dasar turunan fungsi',
    description:
      'Turunan adalah ukuran perubahan suatu fungsi terhadap perubahan variabelnya. Dalam matematika, turunan digunakan untuk mengetahui tingkat perubahan atau kemiringan garis singgung pada suatu kurva.',
    formula: "f'(x) = lim [f(x+h) - f(x)] / h",
    note: 'Dengan h mendekati 0.',
    example: {
      question: 'Jika f(x) = x², tentukan nilai f(2).',
      answer: 'f(2) = 2² = 4',
      steps: [
        'Diketahui fungsi f(x) = x².',
        'Substitusikan x dengan 2.',
        'f(2) = 2 × 2.',
        'Jadi, f(2) = 4.',
      ],
    },
  },
  {
    id: 2,
    title: 'Turunan Konstanta',
    subtitle: 'Turunan dari bilangan tetap',
    description:
      'Konstanta adalah bilangan yang tidak memiliki variabel. Turunan dari suatu konstanta selalu menghasilkan nol.',
    formula: "f(x) = c → f'(x) = 0",
    note: 'c merupakan bilangan konstanta.',
    example: {
      question: 'Tentukan turunan dari f(x) = 15.',
      answer: "f'(x) = 0",
      steps: [
        'Diketahui f(x) = 15.',
        'Gunakan aturan turunan konstanta.',
        'Turunan dari setiap bilangan tetap adalah 0.',
        "Jadi, f'(x) = 0.",
      ],
    },
  },
  {
    id: 3,
    title: 'Aturan Pangkat',
    subtitle: 'Rumus dasar turunan fungsi berpangkat',
    description:
      'Aturan pangkat digunakan untuk menurunkan fungsi berbentuk x berpangkat n. Pangkat dikalikan ke depan, kemudian pangkatnya dikurangi satu.',
    formula: "f(x) = xⁿ → f'(x) = n · xⁿ⁻¹",
    note: 'n merupakan pangkat dari variabel x.',
    example: {
      question: 'Tentukan turunan f(x) = 3x⁴.',
      answer: "f'(x) = 12x³",
      steps: [
        'Diketahui f(x) = 3x⁴.',
        'Kalikan koefisien 3 dengan pangkat 4.',
        '3 × 4 = 12.',
        'Kurangi pangkat 4 dengan 1 menjadi 3.',
        "Jadi, f'(x) = 12x³.",
      ],
    },
  },
  {
    id: 4,
    title: 'Penjumlahan & Pengurangan',
    subtitle: 'Menurunkan fungsi dengan beberapa suku',
    description:
      'Turunan dari penjumlahan atau pengurangan beberapa fungsi dapat dihitung dengan menurunkan setiap suku secara terpisah.',
    formula: "(f ± g)' = f' ± g'",
    note: 'Turunkan setiap suku secara terpisah.',
    example: {
      question: 'Tentukan turunan f(x) = 3x² + 6x + 5.',
      answer: "f'(x) = 6x + 6",
      steps: [
        'Diketahui f(x) = 3x² + 6x + 5.',
        'Turunan 3x² adalah 6x.',
        'Turunan 6x adalah 6.',
        'Turunan konstanta 5 adalah 0.',
        "Jadi, f'(x) = 6x + 6.",
      ],
    },
  },
  {
    id: 5,
    title: 'Interval Naik & Turun',
    subtitle: 'Menentukan perilaku grafik fungsi',
    description:
      'Turunan pertama dapat digunakan untuk menentukan interval naik dan turun suatu fungsi. Jika f’(x) positif, fungsi naik. Jika f’(x) negatif, fungsi turun.',
    formula: "f'(x) > 0 : Naik\nf'(x) < 0 : Turun",
    note: 'Periksa tanda turunan pertama pada setiap interval.',
    example: {
      question: 'Tentukan interval naik dan turun f(x) = x² - 4x.',
      answer: 'Naik: x > 2 | Turun: x < 2',
      steps: [
        'Diketahui f(x) = x² - 4x.',
        "Turunan pertama: f'(x) = 2x - 4.",
        'Cari titik kritis: 2x - 4 = 0.',
        'Diperoleh x = 2.',
        'Untuk x < 2, turunan negatif sehingga fungsi turun.',
        'Untuk x > 2, turunan positif sehingga fungsi naik.',
      ],
    },
  },
  {
    id: 6,
    title: 'Titik Stasioner',
    subtitle: 'Menentukan titik maksimum dan minimum',
    description:
      'Titik stasioner adalah titik pada grafik fungsi ketika turunan pertama bernilai nol. Titik ini dapat menjadi titik maksimum lokal, minimum lokal, atau titik belok stasioner.',
    formula: "f'(x) = 0",
    note: 'Gunakan turunan kedua atau uji tanda untuk menentukan jenis titiknya.',
    example: {
      question: 'Tentukan titik stasioner f(x) = x² - 4x + 3.',
      answer: 'Titik minimum: (2, -1)',
      steps: [
        'Diketahui f(x) = x² - 4x + 3.',
        "Turunan pertama: f'(x) = 2x - 4.",
        'Samakan dengan nol: 2x - 4 = 0.',
        'Diperoleh x = 2.',
        'Substitusikan ke fungsi awal: f(2) = 4 - 8 + 3 = -1.',
        'Karena turunan kedua f”(x) = 2 (positif), titik tersebut merupakan minimum lokal.',
        'Jadi, titik minimum adalah (2, -1).',
      ],
    },
  },
]

export default materials
