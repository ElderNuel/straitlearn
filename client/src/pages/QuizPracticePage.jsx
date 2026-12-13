import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, RefreshCw, XCircle } from 'lucide-react'
import { api } from '../services/api'
import { useLearning } from '../context/LearningContext'

export default function QuizPracticePage() {
  const { lessonId }=useParams()
  const { language, recordQuiz }=useLearning()
  const [questions,setQuestions]=useState([])
  const [answers,setAnswers]=useState({})
  const [result,setResult]=useState(null)

  useEffect(()=>{api.getQuiz(lessonId).then(setQuestions)},[lessonId])
  const text=(value)=>value?.[language]||value?.EN||''

  const submit=async ()=>{
    if(!questions.length)return
    const numericLessonId=Number(lessonId)
    if(navigator.onLine && !Number.isNaN(numericLessonId) && numericLessonId>0){
      try{
        const liveResult=await api.submitQuiz(numericLessonId,answers)
        recordQuiz(String(numericLessonId),liveResult.score,liveResult.passed)
        setResult({
          score:liveResult.score,
          passed:liveResult.passed,
          unlockedRemedial:liveResult.unlockedRemedial,
          remedialHints:liveResult.remedialHints||[],
          correct:undefined,
          total:questions.length,
        })
        return
      }catch{
        // The local check below keeps learning available when the classroom is resting.
      }
    }
    let correct=0
    questions.forEach((question)=>{if(Number(answers[question.id])===question.correct)correct++})
    const score=Math.round((correct/questions.length)*100)
    const passed=score>=70
    recordQuiz(lessonId,score,passed)
    setResult({score,passed,correct,total:questions.length})
  }

  const retry=()=>{setAnswers({});setResult(null)}
  if(!questions.length)return <div className="mx-auto max-w-3xl px-4 py-16">Getting your Quick Check ready…</div>

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to={`/lesson/${lessonId}`} className="text-sm font-bold text-brand-700">← Back to lesson</Link>
      <h1 className="mt-4 text-fluid-lg font-black text-stone-900">Quick Check</h1>
      {!result&&<div className="mt-6 space-y-5">{questions.map((question,index)=><section key={question.id} className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
        <p className="mb-4 font-extrabold text-stone-900">{index+1}. {text(question.prompt)}</p>
        <div className="grid gap-2">{text(question.options).map((option,optionIndex)=><label key={option} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${Number(answers[question.id])===optionIndex?'border-brand-500 bg-amber-50':'border-stone-200'}`}><input type="radio" name={question.id} checked={Number(answers[question.id])===optionIndex} onChange={()=>setAnswers({...answers,[question.id]:optionIndex})}/><span>{option}</span></label>)}</div>
      </section>)}<button disabled={Object.keys(answers).length<questions.length} onClick={submit} className="w-full rounded-2xl bg-forest px-5 py-4 font-extrabold text-white disabled:opacity-40">Check my answer</button></div>}
      {result&&<div className="mt-6">
        {result.passed?<div className="rounded-[1.75rem] border border-green-200 bg-green-50 p-6 text-center"><CheckCircle2 className="mx-auto h-12 w-12 text-green-700"/><h2 className="mt-3 text-2xl font-black">You did it! {result.score}%</h2><p className="mt-2 text-stone-600">You are ready for the next step.</p></div>:<div className="rounded-[1.75rem] border border-amber-200 bg-amber-50 p-6"><h2 className="flex items-center gap-2 text-2xl font-black text-stone-900"><XCircle className="text-brand-600"/>Keep going — you are learning</h2><p className="mt-2 text-stone-600">You scored {result.score}%. Let us try the steps together.</p><h3 className="mt-5 font-black">Helpful Hints</h3><div className="mt-3 space-y-3">{result.remedialHints?.length?result.remedialHints.map((hint)=><div key={hint} className="rounded-xl bg-white p-4">• {typeof hint==='string'?hint:text(hint)}</div>):questions.map((question)=><div key={question.id} className="rounded-xl bg-white p-4"><ol className="space-y-2">{(Array.isArray(text(question.hint))?text(question.hint):[text(question.hint)]).map((hint)=><li key={hint}>• {hint}</li>)}</ol></div>)}</div></div>}
        <div className="mt-5 flex gap-3"><button onClick={retry} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 font-extrabold"><RefreshCw className="h-5 w-5"/>Try Again</button><Link to="/dashboard" className="flex flex-1 items-center justify-center rounded-xl bg-forest px-5 py-3 font-extrabold text-white">See My Progress</Link></div>
      </div>}
    </div>
  )
}
