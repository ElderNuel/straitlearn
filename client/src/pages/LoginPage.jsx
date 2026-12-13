import { useState } from 'react'
import { Link,useLocation,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [busy,setBusy]=useState(false)
  const { login }=useAuth()
  const navigate=useNavigate()
  const location=useLocation()
  const submit=async (event)=>{event.preventDefault();setBusy(true);await login(email||'learner@straitlearn.local',password||'Demo@123');navigate(location.state?.from||'/dashboard');setBusy(false)}
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-soft">
        <h1 className="text-fluid-lg font-black">Welcome back</h1><p className="mt-2 text-stone-500">Log in and continue learning.</p>
        <form onSubmit={submit} className="mt-6 space-y-4"><label className="block font-bold">Email<input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3" placeholder="you@example.com"/></label><label className="block font-bold">Password<input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3" placeholder="Your password"/></label><button disabled={busy} className="w-full rounded-xl bg-forest px-5 py-3.5 font-extrabold text-white">{busy?'Opening your classroom…':'Log in'}</button></form>
        <p className="mt-5 text-center text-sm text-stone-500">New here? <Link className="font-bold text-brand-700" to="/register">Create a free account</Link></p>
      </div>
    </div>
  )
}
