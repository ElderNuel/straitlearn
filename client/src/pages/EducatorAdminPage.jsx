import { useState } from 'react'
import { Plus, Save } from 'lucide-react'
import { api } from '../services/api'

export default function EducatorAdminPage() {
  const [form,setForm]=useState({title:'',subject:'Numeracy',story:'',hint:'',language:'EN',courseId:'1'})
  const [status,setStatus]=useState('')
  const [saved,setSaved]=useState([])
  const update=(key,value)=>setForm((current)=>({...current,[key]:value}))
  const add=async ()=>{
    if(!form.title.trim())return
    const item={...form,id:Date.now()}
    setSaved((current)=>[item,...current])
    const existing=JSON.parse(localStorage.getItem('straitlearn_educator_drafts')||'[]')
    localStorage.setItem('straitlearn_educator_drafts',JSON.stringify([item,...existing]))
    if(navigator.onLine){
      try{
        await api.createLesson({
          courseId:Number(form.courseId),
          orderIndex:1,
          title:form.title,
          storyScenario:form.story,
          explanationBody:form.story,
          everydayExample:form.hint,
          estimatedMinutes:5,
          translations:{},
          questions:[{
            prompt:`What lesson do you remember from: ${form.title}?`,
            options:['The first step','The whole story','No idea'],
            correctOptionIndex:1,
            remedialHint:form.hint,
            translations:{},
          }],
        })
        setStatus('Lesson saved to the classroom.')
      }catch(cause){
        setStatus(cause.message || 'Lesson saved as a draft on this device.')
      }
    }else{
      setStatus('Saved on this device. It will be sent when the classroom is online.')
    }
    setForm({title:'',subject:'Numeracy',story:'',hint:'',language:'EN',courseId:'1'})
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div><p className="text-sm font-black uppercase tracking-widest text-brand-700">Teacher room</p><h1 className="mt-2 text-fluid-lg font-black">Add a story lesson</h1></div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.75fr]">
        <section className="rounded-[1.75rem] border border-stone-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="font-bold">Lesson title<input value={form.title} onChange={(e)=>update('title',e.target.value)} className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"/></label>
            <label className="font-bold">Subject<select value={form.subject} onChange={(e)=>update('subject',e.target.value)} className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"><option>Numeracy</option><option>Literacy</option><option>Digital Safety</option><option>Everyday Science</option></select></label>
            <label className="font-bold">Classroom course number<input value={form.courseId} onChange={(e)=>update('courseId',e.target.value)} type="number" min="1" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"/></label>
            <label className="font-bold sm:col-span-2">Everyday story<textarea value={form.story} onChange={(e)=>update('story',e.target.value)} rows="4" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"/></label>
            <label className="font-bold">Helpful hint<textarea value={form.hint} onChange={(e)=>update('hint',e.target.value)} rows="3" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"/></label>
            <label className="font-bold">Language<select value={form.language} onChange={(e)=>update('language',e.target.value)} className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-normal"><option>EN</option><option>IG</option><option>HA</option><option>YO</option><option>SW</option></select></label>
          </div>
          <button onClick={add} className="mt-5 flex items-center gap-2 rounded-xl bg-forest px-5 py-3 font-extrabold text-white"><Save className="h-5 w-5"/>Save lesson draft</button>
          {status&&<p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-900">{status}</p>}
        </section>
        <aside className="rounded-[1.75rem] bg-amber-50 p-6">
          <h2 className="flex items-center gap-2 font-black"><Plus className="h-5 w-5"/>New lesson drafts</h2>
          <div className="mt-4 space-y-3">{saved.length?saved.map((item)=><div key={item.id} className="rounded-xl bg-white p-4"><p className="font-bold">{item.title}</p><p className="mt-1 text-xs text-stone-500">{item.subject} · {item.language}</p></div>):<p className="rounded-xl bg-white p-4 text-sm text-stone-500">Your saved drafts will appear here.</p>}</div>
        </aside>
      </div>
    </div>
  )
}
