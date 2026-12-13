import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Download, Minus, Plus, Languages } from 'lucide-react'
import { api } from '../services/api'
import { useLearning } from '../context/LearningContext'

export default function LessonReaderPage() {
  const { lessonId }=useParams()
  const { language, changeLanguage, saveOfflineLesson, isLessonSaved }=useLearning()
  const [lesson,setLesson]=useState(null)
  const [questions,setQuestions]=useState([])
  const [size,setSize]=useState(18)
  const [compare,setCompare]=useState(false)

  useEffect(()=>{api.getLesson(lessonId).then(setLesson);api.getQuiz(lessonId).then(setQuestions)},[lessonId])
  if(!lesson)return <div className="mx-auto max-w-4xl px-4 py-16">Opening your story…</div>

  const text=(value)=>value?.[language]||value?.EN||''
  const saved=isLessonSaved(lesson.id)
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link to={`/catalog/${lesson.courseId}`} className="text-sm font-bold text-brand-700">← Back to subject</Link>
        <div className="flex items-center gap-2">
          <button aria-label="Smaller text" onClick={()=>setSize((value)=>Math.max(15,value-1))} className="grid h-9 w-9 place-items-center rounded-lg border bg-white"><Minus className="h-4 w-4"/></button>
          <span className="text-sm font-bold">A</span>
          <button aria-label="Larger text" onClick={()=>setSize((value)=>Math.min(24,value+1))} className="grid h-9 w-9 place-items-center rounded-lg border bg-white"><Plus className="h-4 w-4"/></button>
          <button onClick={()=>setCompare(!compare)} className={`ml-2 rounded-lg px-3 py-2 text-sm font-bold ${compare?'bg-forest text-white':'border bg-white'}`}><Languages className="mr-1 inline h-4 w-4"/>Compare with English</button>
        </div>
      </div>
      <article style={{fontSize:size}}>
        <h1 className="text-fluid-lg font-black leading-tight text-stone-900">{text(lesson.title)}</h1>
        {compare&&language!=='EN'&&<p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-base"><span className="font-black">EN:</span> {lesson.title.EN}</p>}
        <div className="mt-8 grid gap-5">
          <section className="rounded-[1.75rem] border border-amber-200 bg-amber-50 p-6">
            <p className="text-xs font-black uppercase tracking-widest text-brand-700">Everyday Story</p>
            <p className="mt-3 leading-8">{text(lesson.story)}</p>
            {compare&&language!=='EN'&&<p className="mt-4 border-t border-amber-200 pt-4 text-base"><span className="font-black">EN:</span> {lesson.story.EN}</p>}
          </section>
          <section className="rounded-[1.75rem] border border-green-200 bg-green-50 p-6">
            <p className="text-xs font-black uppercase tracking-widest text-green-700">Step-by-Step Lesson</p>
            <ol className="mt-4 space-y-3">{text(lesson.steps).map((step,index)=><li key={step} className="flex gap-3 leading-7"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-black text-green-700">{index+1}</span><span>{step}</span></li>)}</ol>
          </section>
          <section className="rounded-[1.75rem] border border-sky-200 bg-sky-50 p-6">
            <p className="text-xs font-black uppercase tracking-widest text-sky-700">Real-Life Example</p>
            <p className="mt-3 font-bold leading-8">{text(lesson.example)}</p>
          </section>
        </div>
      </article>
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row">
        <button onClick={()=>saveOfflineLesson(lesson,questions)} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 font-extrabold ${saved?'bg-green-100 text-green-800':'bg-forest text-white'}`}><Download className="h-5 w-5"/>{saved?'Saved on this device':'Save Offline to Phone'}</button>
        <Link to={`/quiz/${lesson.id}`} className="flex flex-1 items-center justify-center rounded-xl bg-brand-500 px-5 py-3 font-extrabold text-white">Try Quick Check →</Link>
      </div>
    </div>
  )
}
