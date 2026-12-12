
const STORAGE_KEY = 'deriva_quiz_history'

// Mengambil seluruh riwayat quiz
export function getQuizHistory() {
  const savedHistory = localStorage.getItem(STORAGE_KEY)

  return savedHistory ? JSON.parse(savedHistory) : []
}

// Menyimpan hasil quiz baru
export function saveQuizResult(score, totalQuestions) {
  const history = getQuizHistory()

  const newResult = {
    id: Date.now(),
    score,
    totalQuestions,
    percentage: Math.round((score / totalQuestions) * 100),
    date: new Date().toISOString()
  }

  const updatedHistory = [newResult, ...history]

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory))

  return updatedHistory
}

// Menghapus seluruh riwayat quiz
export function clearQuizHistory() {
  localStorage.removeItem(STORAGE_KEY)
}
