import { useState } from 'react'
import { Link,useLocation,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const location=useLocation()
  const [email,setEmail]=useState(location.state?.email||'')
  const [password,setPassword]=useState('')
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const { login }=useAuth()
  const navigate=useNavigate()
  const submit=async (event)=>{
    event.preventDefault()
    setBusy(true)
    setError('')
    try{
      await login(email,password)
      navigate(location.state?.from||'/dashboard')
    }catch(cause){
      setError(cause.message==='Failed to fetch'
        ? 'Waking up your classroom… please wait a few seconds.'
        : cause.message)
    }finally{
      setBusy(false)
    }
  }
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-soft">
        <h1 className="text-fluid-lg font-black">Welcome back</h1><p className="mt-2 text-stone-500">Log in and continue learning.</p>
        <form onSubmit={submit} className="mt-6 space-y-4"><label className="block font-bold">Email<input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" required className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3" placeholder="you@example.com"/></label><label className="block font-bold">Password<input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" required className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3" placeholder="Your password"/></label>{error&&<p className="rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-900">{error}</p>}<button disabled={busy} className="w-full rounded-xl bg-forest px-5 py-3.5 font-extrabold text-white">{busy?'Waking up your classroom… please wait a few seconds.':'Log in'}</button></form>
        <p className="mt-5 text-center text-sm text-stone-500">New here? <Link className="font-bold text-brand-700" to="/register">Create a free account</Link></p>
      </div>
    </div>
  )
}
