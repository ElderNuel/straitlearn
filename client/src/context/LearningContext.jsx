import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
import { useAuth } from './AuthContext'

const LearningContext = createContext(null)
const read = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

export function LearningProvider({ children }) {
  const { token } = useAuth()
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
    const handleLanguageChange = (event) => {
      if (['EN', 'IG', 'HA', 'YO', 'SW'].includes(event.detail)) setLanguage(event.detail)
    }
    window.addEventListener('straitlearn-language-change', handleLanguageChange)
    return () => window.removeEventListener('straitlearn-language-change', handleLanguageChange)
  }, [])

  useEffect(() => {
    if (!token) return
    api.getProgress().then((records) => {
      if (!Array.isArray(records)) return
      const normalized = records.map((record) => ({
        lessonId: String(record.lessonId),
        score: record.bestScore || record.score || 0,
        bestScore: record.bestScore || record.score || 0,
        passed: Boolean(record.mastered),
        completedAt: record.updatedAt || new Date().toISOString(),
      }))
      setProgress(normalized)
    }).catch(() => { /* Saved progress stays on this device until the classroom is ready. */ })
  }, [token])

  useEffect(() => {
    const flush = async () => {
      if (!token || !navigator.onLine || pendingSync.length === 0) return
      try {
        await api.syncProgress(pendingSync)
        setPendingSync([])
        const records = await api.getProgress()
        if (Array.isArray(records)) {
          setProgress(records.map((record) => ({
            lessonId: String(record.lessonId),
            score: record.bestScore || record.score || 0,
            bestScore: record.bestScore || record.score || 0,
            passed: Boolean(record.mastered),
            completedAt: record.updatedAt || new Date().toISOString(),
          })))
        }
      } catch { /* Keep the queue for the next try. */ }
    }
    flush()
    window.addEventListener('online', flush)
    return () => window.removeEventListener('online', flush)
  }, [pendingSync, token])

  const changeLanguage = (code) => {
    if (['EN', 'IG', 'HA', 'YO', 'SW'].includes(code)) setLanguage(code)
  }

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
    const numericLessonId = Number(lessonId)
    const progressLessonId = String(lessonId)
    const item = {
      lessonId: numericLessonId,
      score,
      completed: true,
      mastered: passed,
      bestScore: score,
    }
    setProgress((current) => {
      const previous = current.find((entry) => String(entry.lessonId) === progressLessonId)
      if (previous && previous.bestScore >= score) return current
      return [
        ...current.filter((entry) => String(entry.lessonId) !== progressLessonId),
        { ...item, lessonId: progressLessonId, bestScore: score },
      ]
    })
    if (!Number.isNaN(numericLessonId) && numericLessonId > 0) {
      setPendingSync((current) => [...current, item])
    }
  }

  const value = useMemo(() => ({
    language, changeLanguage, offlineLessons, saveOfflineLesson, isLessonSaved,
    bookmarks, toggleBookmark, progress, recordQuiz, pendingSync,
  }), [language, offlineLessons, bookmarks, progress, pendingSync])

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
}

export const useLearning = () => useContext(LearningContext)
