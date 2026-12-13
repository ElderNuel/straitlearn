import { Link } from 'react-router-dom'
import { Award, BookOpen, Download, Star } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLearning } from '../context/LearningContext'

export default function StudentDashboardPage() {
  const { user }=useAuth()
  const { offlineLessons,progress }=useLearning()
  const mastered=progress.filter((item)=>item.passed||item.bestScore>=70)
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="rounded-[2rem] bg-forest px-6 py-8 text-white sm:px-8">
        <p className="text-sm font-bold text-green-100">Welcome back</p>
        <h1 className="mt-1 text-fluid-lg font-black">{user?.name||'Learner'}'s learning</h1>
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/10 p-4"><Star className="mb-2 h-5 w-5 text-amber-300 fill-current"/><p className="text-2xl font-black">{mastered.length}</p><p className="text-xs text-green-100">Stars</p></div>
          <div className="rounded-2xl bg-white/10 p-4"><Award className="mb-2 h-5 w-5 text-amber-300"/><p className="text-2xl font-black">{progress.length}</p><p className="text-xs text-green-100">Quick Checks</p></div>
          <div className="rounded-2xl bg-white/10 p-4"><Download className="mb-2 h-5 w-5 text-amber-300"/><p className="text-2xl font-black">{offlineLessons.length}</p><p className="text-xs text-green-100">Saved</p></div>
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-[1.75rem] border border-stone-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><BookOpen className="h-5 w-5 text-brand-600"/>Lessons in progress</h2>
          {progress.length?<div className="mt-5 space-y-3">{progress.map((item)=>{
            const lessonId=String(item.lessonId)
            return <Link key={lessonId} to={`/lesson/${lessonId}`} className="flex items-center justify-between rounded-xl bg-stone-50 p-4"><span className="font-bold">{lessonId.replaceAll('-',' ')}</span><span className="rounded-full bg-white px-3 py-1 text-sm font-black text-brand-700">{item.bestScore}%</span></Link>
          })}</div>:<div className="mt-5 rounded-xl bg-amber-50 p-5 text-stone-600">Start a story lesson to begin your list.</div>}
        </section>
        <section className="rounded-[1.75rem] border border-stone-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><Download className="h-5 w-5 text-green-700"/>Saved on this device</h2>
          {offlineLessons.length?<div className="mt-5 space-y-3">{offlineLessons.map((lesson)=><Link key={lesson.id} to={`/lesson/${lesson.id}`} className="flex items-center justify-between rounded-xl bg-green-50 p-4"><span className="font-bold">{lesson.title.EN}</span><span className="text-sm text-green-700">Ready</span></Link>)}</div>:<div className="mt-5 rounded-xl bg-stone-50 p-5 text-stone-600">No saved lessons yet. Open a lesson and choose “Save Offline to Phone”.</div>}
        </section>
      </div>
    </div>
  )
}
