import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const [form,setForm]=useState({name:'',email:'',password:'',role:'STUDENT'})
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const { register }=useAuth()
  const navigate=useNavigate()
  const submit=async (event)=>{
    event.preventDefault()
    setBusy(true)
    setError('')
    try{
      await register({...form,preferredLanguage:'EN'})
      navigate(form.role==='EDUCATOR'?'/educator':'/dashboard')
    }catch(cause){
      setError(cause.message==='Failed to fetch'
        ? 'Waking up your classroom… please wait a few seconds.'
        : cause.message)
    }finally{
      setBusy(false)
    }
  }
  const update=(key,value)=>setForm((current)=>({...current,[key]:value}))
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-soft">
        <h1 className="text-fluid-lg font-black">Start learning free</h1><p className="mt-2 text-stone-500">Choose the way you will use StraitLearn.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block font-bold">Name<input value={form.name} onChange={(e)=>update('name',e.target.value)} className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3"/></label>
          <label className="block font-bold">Email<input value={form.email} onChange={(e)=>update('email',e.target.value)} type="email" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3"/></label>
          <label className="block font-bold">Password<input value={form.password} onChange={(e)=>update('password',e.target.value)} type="password" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3"/></label>
          <fieldset><legend className="mb-2 font-bold">I am a</legend><div className="grid grid-cols-2 gap-2">{['STUDENT','EDUCATOR'].map((role)=><button type="button" key={role} onClick={()=>update('role',role)} className={`rounded-xl border px-4 py-3 font-bold ${form.role===role?'border-forest bg-green-50 text-forest':'border-stone-200'}`}>{role==='STUDENT'?'Student':'Teacher'}</button>)}</div></fieldset>
          {error&&<p className="rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-900">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-forest px-5 py-3.5 font-extrabold text-white">{busy?'Waking up your classroom… please wait a few seconds.':'Create account'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-stone-500">Already have an account? <Link className="font-bold text-brand-700" to="/login">Log in</Link></p>
      </div>
    </div>
  )
}
