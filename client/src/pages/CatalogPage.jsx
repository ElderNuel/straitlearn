import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { api } from '../services/api'
import { courses, lessons } from '../data/mockData'
import { useLearning } from '../context/LearningContext'

export default function CatalogPage() {
  const { courseId }=useParams()
  const { language }=useLearning()
  const [items,setItems]=useState([])
  const [search,setSearch]=useState('')
  const [subject,setSubject]=useState('')
  const [grade,setGrade]=useState('')

  const [courseLessons,setCourseLessons]=useState([])
  useEffect(()=>{api.getCourses({search,subject,gradeLevel:grade}).then(setItems)},[search,subject,grade])
  useEffect(()=>{
    if(!courseId)return
    api.getCourses({}).then((coursesFromApi)=>setItems(coursesFromApi))
    api.getLessonsForCourse(courseId).then(setCourseLessons)
  },[courseId])

  if(courseId){
    const course=items.find((item)=>String(item.id)===String(courseId)) || courses.find((item)=>item.id===courseId)
    const liveLessons=courseLessons.filter((item)=>String(item.courseId)===String(courseId))
    const shownLessons=liveLessons.length?liveLessons:lessons.filter((item)=>item.courseId===courseId)
    if(!course)return <div className="mx-auto max-w-5xl px-4 py-16"><h1>We could not find that subject.</h1></div>
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link to="/catalog" className="text-sm font-bold text-brand-700">← All subjects</Link>
        <h1 className="mt-4 text-fluid-lg font-black">{typeof course.title==='string'?course.title:(course.title[language]||course.title.EN)}</h1>
        <p className="mt-2 text-stone-600">{typeof course.description==='string'?course.description:(course.description[language]||course.description.EN)}</p>
        <div className="mt-8 grid gap-4">{shownLessons.map((lesson,index)=><Link key={lesson.id} to={`/lesson/${lesson.id}`} className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-full bg-amber-100 font-black text-brand-700">{index+1}</span><div className="flex-1"><h2 className="font-extrabold text-stone-900">{typeof lesson.title==='string'?lesson.title:(lesson.title[language]||lesson.title.EN)}</h2><p className="mt-1 text-sm text-stone-500">{lesson.minutes||lesson.estimatedMinutes||5} min · Story lesson</p></div><span className="text-brand-700">→</span></Link>)}</div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="text-sm font-black uppercase tracking-widest text-brand-700">Choose a subject</p><h1 className="mt-2 text-fluid-lg font-black text-stone-900">What do you want to learn?</h1></div>
        <div className="relative w-full md:w-80"><Search className="absolute left-4 top-3.5 h-5 w-5 text-stone-400"/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search lessons" className="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-12 pr-4 shadow-sm"/></div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {['','Numeracy','Literacy','Digital Safety','Everyday Science'].map((item)=><button key={item||'all'} onClick={()=>setSubject(item)} className={`rounded-full px-4 py-2 text-sm font-bold ${subject===item?'bg-forest text-white':'border border-stone-200 bg-white text-stone-600'}`}>{item||'All subjects'}</button>)}
        <select value={grade} onChange={(e)=>setGrade(e.target.value)} className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-bold"><option value="">Any age or grade</option><option>Primary 1-3</option><option>Primary 4-6</option></select>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((course)=><CourseCard key={course.id} course={course}/>)}</div>
    </div>
  )
}
