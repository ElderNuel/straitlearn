import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Heart, Languages, ShieldCheck, WifiOff } from 'lucide-react'
import LanguageSelector from '../components/LanguageSelector'
import { useAuth } from '../context/AuthContext'

export default function LandingPage() {
  const navigate=useNavigate()
  const { login }=useAuth()
  const chooseRole=async (role)=>{
    await login(role==='Teacher'?'educator@straitlearn.local':'student@straitlearn.local','Demo@123')
    navigate(role==='Teacher'?'/educator':'/dashboard')
  }
  return (
    <div className="overflow-hidden">
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
        <div className="absolute right-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-amber-100/70 blur-3xl"/>
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-bold text-brand-700 shadow-sm"><Heart className="h-4 w-4 fill-current"/> Free learning, for every child</div>
            <h1 className="max-w-3xl text-fluid-xl font-black leading-[1.08] text-stone-900">Learn in a way that <span className="text-brand-600">feels close to home.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-600">Simple stories. Real village and neighborhood moments. Read in the language you know best.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/catalog" className="inline-flex items-center gap-2 rounded-2xl bg-forest px-6 py-3.5 font-extrabold text-white shadow-soft">Start learning free <ArrowRight className="h-5 w-5"/></Link>
              <LanguageSelector />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={()=>chooseRole('Student')} className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 shadow-sm">Try Student</button>
              <button onClick={()=>chooseRole('Teacher')} className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 shadow-sm">Try Teacher</button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-5 top-8 z-10 rounded-2xl bg-white p-4 shadow-soft"><div className="text-2xl">🌳</div><p className="mt-1 text-xs font-bold">A story near home</p></div>
            <div className="absolute -right-4 bottom-10 z-10 rounded-2xl bg-forest p-4 text-white shadow-soft"><p className="text-2xl font-black">★ 12</p><p className="text-xs">Stars earned</p></div>
            <div className="rounded-[2.5rem] border border-amber-100 bg-white p-6 shadow-soft">
              <div className="rounded-[2rem] bg-amber-50 p-5">
                <p className="text-xs font-black uppercase tracking-widest text-brand-700">Today’s little lesson</p>
                <h2 className="mt-3 text-2xl font-black text-stone-900">Share the mangoes</h2>
                <div className="mt-5 grid grid-cols-3 gap-2">{['🥭','🥭','🥭'].map((fruit,i)=><div key={i} className="grid h-20 place-items-center rounded-2xl bg-white text-4xl shadow-sm">{fruit}</div>)}</div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white"><div className="h-full w-2/3 rounded-full bg-brand-500"/></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-stone-200/70 bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {[{Icon:Languages,title:'In your language',text:'English, Igbo, Hausa, Yorùbá, or Swahili'},{Icon:WifiOff,title:'Read without internet',text:'Save lessons on this phone for later'},{Icon:ShieldCheck,title:'Safe and friendly',text:'Simple words and kind help when needed'}].map(({Icon,title,text})=><div key={title} className="flex gap-3 rounded-2xl p-3"><Icon className="mt-1 h-6 w-6 shrink-0 text-brand-600"/><div><h3 className="font-extrabold text-stone-900">{title}</h3><p className="mt-1 text-sm text-stone-500">{text}</p></div></div>)}
        </div>
      </section>
    </div>
  )
}
