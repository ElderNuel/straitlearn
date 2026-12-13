import { courses, lessons, quizByLesson } from '../data/mockData'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
const OFFLINE_LESSONS_KEY = 'straitlearn_offline_lessons'
const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 180))

function getToken() {
  return localStorage.getItem('straitlearn_token') || ''
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    let message = 'The classroom is resting. Please try again.'
    try {
      const body = await response.json()
      if (body?.message) message = Array.isArray(body.message) ? body.message[0] : body.message
    } catch { /* Keep the warm fallback message. */ }
    throw new Error(message)
  }
  return response.json()
}

function localized(value, fallback = '') {
  if (typeof value === 'string') return { EN: value, IG: value, HA: value, YO: value, SW: value }
  if (!value || typeof value !== 'object') return { EN: fallback, IG: fallback, HA: fallback, YO: fallback, SW: fallback }
  const result = { EN: value.EN || value.en || fallback, IG: value.IG || value.ig || '', HA: value.HA || value.ha || '', YO: value.YO || value.yo || '', SW: value.SW || value.sw || '' }
  return result
}

function normalizeCourse(course) {
  const translations = course.translations || {}
  const titleTranslations = course.titleTranslations || {
    EN: course.title,
    IG: translations.ig?.title || translations.IG?.title,
    HA: translations.ha?.title || translations.HA?.title,
    YO: translations.yo?.title || translations.YO?.title,
    SW: translations.sw?.title || translations.SW?.title,
  }
  const descriptionTranslations = course.descriptionTranslations || {
    EN: course.description,
    IG: translations.ig?.description || translations.IG?.description,
    HA: translations.ha?.description || translations.HA?.description,
    YO: translations.yo?.description || translations.YO?.description,
    SW: translations.sw?.description || translations.SW?.description,
  }
  return {
    ...course,
    title: localized(titleTranslations, course.title || ''),
    description: localized(descriptionTranslations, course.description || ''),
    minutes: course.minutes || course.estimatedMinutes || 8,
  }
}

function normalizeLesson(lesson) {
  const tr = lesson.translations || {}
  const body = localized({
    EN: lesson.story || lesson.storyScenario,
    IG: tr.IG?.storyScenario || tr.ig?.storyScenario,
    HA: tr.HA?.storyScenario || tr.ha?.storyScenario,
    YO: tr.YO?.storyScenario || tr.yo?.storyScenario,
    SW: tr.SW?.storyScenario || tr.sw?.storyScenario,
  }, lesson.storyScenario || '')
  const explanation = localized({
    EN: lesson.explanationBody,
    IG: tr.IG?.explanationBody || tr.ig?.explanationBody,
    HA: tr.HA?.explanationBody || tr.ha?.explanationBody,
    YO: tr.YO?.explanationBody || tr.yo?.explanationBody,
    SW: tr.SW?.explanationBody || tr.sw?.explanationBody,
  }, lesson.explanationBody || '')
  const example = localized({
    EN: lesson.everydayExample,
    IG: tr.IG?.everydayExample || tr.ig?.everydayExample,
    HA: tr.HA?.everydayExample || tr.ha?.everydayExample,
    YO: tr.YO?.everydayExample || tr.yo?.everydayExample,
    SW: tr.SW?.everydayExample || tr.sw?.everydayExample,
  }, lesson.everydayExample || '')
  return {
    ...lesson,
    id: String(lesson.id),
    courseId: String(lesson.courseId),
    title: localized({
      EN: lesson.title,
      IG: tr.IG?.title || tr.ig?.title,
      HA: tr.HA?.title || tr.ha?.title,
      YO: tr.YO?.title || tr.yo?.title,
      SW: tr.SW?.title || tr.sw?.title,
    }, lesson.title || ''),
    story: body,
    steps: localized({
      EN: explanation.EN ? explanation.EN.split(/(?<=\.)\s+/).filter(Boolean) : [],
      IG: explanation.IG ? explanation.IG.split(/(?<=\.)\s+/).filter(Boolean) : [],
      HA: explanation.HA ? explanation.HA.split(/(?<=\.)\s+/).filter(Boolean) : [],
      YO: explanation.YO ? explanation.YO.split(/(?<=\.)\s+/).filter(Boolean) : [],
      SW: explanation.SW ? explanation.SW.split(/(?<=\.)\s+/).filter(Boolean) : [],
    }, ''),
    example,
    minutes: lesson.estimatedMinutes || lesson.minutes || 5,
  }
}

function readOfflineLesson(lessonId) {
  try {
    const saved = JSON.parse(localStorage.getItem(OFFLINE_LESSONS_KEY) || '[]')
    return saved.find((item) => String(item.id) === String(lessonId)) || null
  } catch { return null }
}

export const api = {
  getCourses: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.subject) params.set('subject', filters.subject)
    if (filters.gradeLevel) params.set('gradeLevel', filters.gradeLevel)
    if (filters.search) params.set('search', filters.search)
    try {
      const live = await request(`/courses${params.size ? `?${params}` : ''}`)
      if (Array.isArray(live)) return live.map(normalizeCourse)
    } catch { /* Use the read-only first lesson set while the classroom wakes up. */ }
    let data = courses
    if (filters.subject) data = data.filter((item) => item.subject === filters.subject)
    if (filters.gradeLevel) data = data.filter((item) => item.gradeLevel === filters.gradeLevel)
    if (filters.search) {
      const s = filters.search.toLowerCase()
      data = data.filter((item) => `${item.title.EN} ${item.description.EN} ${item.subject}`.toLowerCase().includes(s))
    }
    return wait(data)
  },

  getLessonsForCourse: async (courseId) => {
    try {
      const live = await request(`/courses/${courseId}/lessons`)
      if (Array.isArray(live)) return live.map(normalizeLesson)
    } catch { /* Fall back to built-in stories. */ }
    return wait(lessons.filter((lesson) => lesson.courseId === String(courseId)))
  },

  getLesson: async (lessonId) => {
    const offline = readOfflineLesson(lessonId)
    try {
      const live = await request(`/lessons/${lessonId}`)
      if (live) return normalizeLesson(live)
    } catch { /* Offline lesson data is checked before the built-in stories. */ }
    if (offline) return offline
    return wait(lessons.find((lesson) => lesson.id === String(lessonId)) || null)
  },

  getQuiz: async (lessonId) => {
    const offline = readOfflineLesson(lessonId)
    if (offline?.questions?.length) return offline.questions
    try {
      const lesson = await request(`/lessons/${lessonId}`)
      if (lesson?.questions) {
        return lesson.questions.map((question) => {
          const tr = question.translations || {}
          return {
            id: String(question.id),
            prompt: localized({
              EN: question.prompt,
              IG: tr.IG?.prompt || tr.ig?.prompt,
              HA: tr.HA?.prompt || tr.ha?.prompt,
              YO: tr.YO?.prompt || tr.yo?.prompt,
              SW: tr.SW?.prompt || tr.sw?.prompt,
            }, question.prompt),
            options: localized({
              EN: question.options,
              IG: tr.IG?.options || tr.ig?.options,
              HA: tr.HA?.options || tr.ha?.options,
              YO: tr.YO?.options || tr.yo?.options,
              SW: tr.SW?.options || tr.sw?.options,
            }, question.options),
            correct: question.correctOptionIndex,
            hint: localized({
              EN: [question.remedialHint].filter(Boolean),
              IG: [tr.IG?.remedialHint || tr.ig?.remedialHint].filter(Boolean),
              HA: [tr.HA?.remedialHint || tr.ha?.remedialHint].filter(Boolean),
              YO: [tr.YO?.remedialHint || tr.yo?.remedialHint].filter(Boolean),
              SW: [tr.SW?.remedialHint || tr.sw?.remedialHint].filter(Boolean),
            }, ''),
          }
        })
      }
    } catch { /* Use the bundled practice questions. */ }
    return wait(quizByLesson[String(lessonId)] || [])
  },

  login: async (email, password) => {
    const live = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    return { token: live.access_token || live.token, user: live.user }
  },

  register: async (payload) => {
    const live = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        password: payload.password,
        role: payload.role,
        preferredLanguage: payload.preferredLanguage,
      }),
    })
    return { token: live.access_token || live.token, user: live.user }
  },

  submitQuiz: async (lessonId, answers) =>
    request(`/quizzes/lessons/${lessonId}/submit`, { method: 'POST', body: JSON.stringify({ answers }) }),

  syncProgress: async (items) =>
    request('/progress/sync', { method: 'POST', body: JSON.stringify({ items }) }),

  getProgress: async () => request('/progress/me'),

  createCourse: async (payload) => request('/courses', { method: 'POST', body: JSON.stringify(payload) }),
  createLesson: async (payload) => request('/lessons', { method: 'POST', body: JSON.stringify(payload) }),
}
