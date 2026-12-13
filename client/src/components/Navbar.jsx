import { Link, NavLink } from 'react-router-dom'
import { BookOpen, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import LanguageSelector from './LanguageSelector'

export default function Navbar() {
  const [open,setOpen]=useState(false)
  const { isAuthenticated,user,logout }=useAuth()
  const linkClass=({isActive})=>`rounded-xl px-3 py-2 text-sm font-bold ${isActive?'bg-amber-100 text-brand-700':'text-stone-600 hover:bg-stone-100'}`
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-white"><BookOpen className="h-5 w-5"/></span><span className="text-lg font-black text-forest">StraitLearn</span></Link>
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/catalog" className={linkClass}>Learn</NavLink>
          {isAuthenticated&&<NavLink to="/dashboard" className={linkClass}>My progress</NavLink>}
          {user?.role==='EDUCATOR'&&<NavLink to="/educator" className={linkClass}>Teacher room</NavLink>}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSelector compact />
          {isAuthenticated?<button onClick={logout} className="grid h-10 w-10 place-items-center rounded-full bg-stone-100 text-stone-600" title="Log out"><LogOut className="h-4 w-4"/></button>:<Link to="/login" className="rounded-xl bg-forest px-4 py-2 text-sm font-bold text-white">Log in</Link>}
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-xl bg-stone-100 md:hidden" onClick={()=>setOpen(!open)} aria-label="Open menu">{open?<X/>:<Menu/>}</button>
      </div>
      {open&&<div className="border-t border-stone-100 px-4 py-3 md:hidden">
        <div className="flex flex-col gap-2"><Link to="/catalog" className="rounded-xl px-3 py-2 font-bold">Learn</Link>{isAuthenticated&&<Link to="/dashboard" className="rounded-xl px-3 py-2 font-bold">My progress</Link>}{user?.role==='EDUCATOR'&&<Link to="/educator" className="rounded-xl px-3 py-2 font-bold">Teacher room</Link>}<LanguageSelector /></div>
      </div>}
    </header>
  )
}
