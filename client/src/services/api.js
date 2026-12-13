import { courses, lessons, quizByLesson } from '../data/mockData'
const API_URL = import.meta.env.VITE_API_URL || ''
const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 180))

async function request(path, options = {}) {
  if (!API_URL) return null
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type':'application/json', ...(options.headers || {}) },
    ...options,
  })
  if (!response.ok) throw new Error('The classroom is resting. Please try again.')
  return response.json()
}

export const api = {
  getCourses: async (filters={}) => {
    const live = await request('/courses')
    if (live) return live
    let data=courses
    if(filters.subject) data=data.filter((item)=>item.subject===filters.subject)
    if(filters.gradeLevel) data=data.filter((item)=>item.gradeLevel===filters.gradeLevel)
    if(filters.search){const s=filters.search.toLowerCase();data=data.filter((item)=>`${item.title.EN} ${item.description.EN} ${item.subject}`.toLowerCase().includes(s))}
    return wait(data)
  },
  getLessonsForCourse: async (courseId)=>wait(lessons.filter((lesson)=>lesson.courseId===courseId)),
  getLesson: async (lessonId)=>wait(lessons.find((lesson)=>lesson.id===lessonId)||null),
  getQuiz: async (lessonId)=>wait(quizByLesson[lessonId]||[]),
  login: async (email,password)=>{
    const live=await request('/auth/login',{method:'POST',body:JSON.stringify({email,password})})
    if(live)return { token:live.access_token||live.token, user:live.user }
    return wait({token:'demo-straitlearn-token',user:{id:'demo',name:email.split('@')[0]||'Learner',role:'STUDENT',email}})
  },
  register: async (payload)=>{
    const live=await request('/auth/register',{method:'POST',body:JSON.stringify(payload)})
    if(live)return { token:live.access_token||live.token, user:live.user }
    return wait({token:'demo-straitlearn-token',user:{id:'demo',name:payload.name,role:payload.role||'STUDENT',email:payload.email}})
  },
  syncProgress: async (items)=>(await request('/progress/sync',{method:'POST',body:JSON.stringify({items})}))||wait({synced:true}),
}
