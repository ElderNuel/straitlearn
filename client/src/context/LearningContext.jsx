import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'

const LearningContext = createContext(null)
const read = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

export function LearningProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('straitlearn_lang') || 'EN')
  const [offlineLessons, setOfflineLessons] = useState(() => read('straitlearn_offline_lessons', []))
  const [pendingSync, setPendingSync] = useState(() => read('straitlearn_pending_sync', []))
  const [bookmarks, setBookmarks] = useState(() => read('straitlearn_bookmarks', []))
  const [progress, setProgress] = useState(() => read('straitlearn_progress', []))

  useEffect(() => localStorage.setItem('straitlearn_lang', language), [language])
  useEffect(() => localStorage.setItem('straitlearn_offline_lessons', JSON.stringify(offlineLessons)), [offlineLessons])
  useEffect(() => localStorage.setItem('straitlearn_pending_sync', JSON.stringify(pendingSync)), [pendingSync])
  useEffect(() => localStorage.setItem('straitlearn_bookmarks', JSON.stringify(bookmarks)), [bookmarks])
  useEffect(() => localStorage.setItem('straitlearn_progress', JSON.stringify(progress)), [progress])

  useEffect(() => {
    const flush = async () => {
      if (!navigator.onLine || pendingSync.length === 0) return
      try {
        await api.syncProgress(pendingSync)
        setPendingSync([])
      } catch { /* Keep the queue for the next try. */ }
    }
    flush()
    window.addEventListener('online', flush)
    return () => window.removeEventListener('online', flush)
  }, [pendingSync])

  const changeLanguage = (code) => setLanguage(code)

  const saveOfflineLesson = (lesson, questions = []) => {
    setOfflineLessons((current) => {
      const next = current.filter((item) => item.id !== lesson.id)
      return [...next, { ...lesson, questions, savedAt: new Date().toISOString() }]
    })
  }

  const isLessonSaved = (lessonId) => offlineLessons.some((item) => item.id === lessonId)

  const toggleBookmark = (courseId) => {
    setBookmarks((current) => current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId])
  }

  const recordQuiz = (lessonId, score, passed) => {
    const item = { lessonId, score, passed, completedAt: new Date().toISOString() }
    setProgress((current) => {
      const previous = current.find((entry) => entry.lessonId === lessonId)
      if (previous && previous.bestScore >= score) return current
      return [...current.filter((entry) => entry.lessonId !== lessonId), { ...item, bestScore: score }]
    })
    setPendingSync((current) => [...current, item])
  }

  const value = useMemo(() => ({
    language, changeLanguage, offlineLessons, saveOfflineLesson, isLessonSaved,
    bookmarks, toggleBookmark, progress, recordQuiz, pendingSync,
  }), [language, offlineLessons, bookmarks, progress, pendingSync])

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
}

export const useLearning = () => useContext(LearningContext)
