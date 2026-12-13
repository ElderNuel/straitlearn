import { Link } from 'react-router-dom'
import { Bookmark, BookOpen, Clock3, ShieldCheck, Sun, Droplets } from 'lucide-react'
import { useLearning } from '../context/LearningContext'

const icons = { sun: Sun, book: BookOpen, shield: ShieldCheck, drop: Droplets }

export default function CourseCard({ course }) {
  const { language, bookmarks, toggleBookmark } = useLearning()
  const Icon = icons[course.icon] || BookOpen
  const saved = bookmarks.includes(course.id)
  const title = typeof course.title === 'string' ? course.title : (course.title[language] || course.title.EN)
  const description = typeof course.description === 'string' ? course.description : (course.description[language] || course.description.EN)

  return (
    <article className="group rounded-[1.75rem] border border-stone-200/80 bg-white p-5 shadow-soft transition hover:-translate-y-1">
      <div className="mb-5 flex items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl ${course.color === 'green' ? 'bg-green-100 text-green-700' : course.color === 'blue' ? 'bg-sky-100 text-sky-700' : course.color === 'teal' ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700'}`}>
          <Icon className="h-6 w-6" />
        </div>
        <button aria-label={saved ? 'Remove bookmark' : 'Bookmark course'} onClick={()=>toggleBookmark(course.id)}
          className={`grid h-10 w-10 place-items-center rounded-full ${saved ? 'bg-forest text-white' : 'bg-stone-100 text-stone-500'}`}>
          <Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">{course.subject}</p>
      <h3 className="text-xl font-extrabold text-stone-900">{title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">{description}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs font-bold text-stone-500"><Clock3 className="h-4 w-4" /> {course.minutes} min</span>
        <Link to={`/catalog/${course.id}`} className="rounded-xl bg-forest px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-brand-600">Start learning</Link>
      </div>
    </article>
  )
}
