import { languages } from '../data/mockData'
import { useLearning } from '../context/LearningContext'

export default function LanguageSelector({ compact = false }) {
  const { language, changeLanguage } = useLearning()
  return (
    <label className="flex items-center gap-2">
      {!compact && <span className="hidden text-sm font-semibold text-stone-600 sm:inline">Language</span>}
      <select aria-label="Choose language" value={language} onChange={(event)=>changeLanguage(event.target.value)}
        className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-bold text-forest shadow-sm">
        {languages.map((item)=><option key={item.code} value={item.code}>{item.short} · {item.name}</option>)}
      </select>
    </label>
  )
}
