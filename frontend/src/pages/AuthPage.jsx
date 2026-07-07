/**
 * Functionality: Page component for user login and registration.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/Button.jsx'
import Field, { inputClass } from '../components/Field.jsx'

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const { login, signup } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password.trim() || (isSignup && !form.name.trim())) {
      setError('Please fill all required fields.')
      return
    }

    setLoading(true)
    try {
      if (isSignup) {
        await signup({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      } else {
        await login({ email: form.email.trim(), password: form.password })
      }
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_35%),radial-gradient(circle_at_bottom_right,#fce7f3,transparent_30%),#f8fafc] px-4 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
            <Sparkles size={16} />
            AI-powered task planning
          </div>
          <h1 className="mt-6 max-w-2xl text-5xl font-black tracking-tight text-slate-950">
            Turn rough ideas into clear, prioritized tasks.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            A clean task manager with authentication, filters, drag-and-drop workflow, and Gemini suggestions from your secure backend.
          </p>
          <div className="mt-8 grid max-w-xl gap-3">
            {['Create tasks with due dates and priorities', 'Move work through To Do, In Progress, and Done', 'Generate descriptions using AI Suggest'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/70 p-4 shadow-sm">
                <CheckCircle2 className="text-emerald-600" size={20} />
                <span className="font-semibold text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card mx-auto w-full max-w-md rounded-3xl p-6 shadow-soft sm:p-8">
          <div className="mb-6">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
              <Sparkles size={22} />
            </div>
            <h2 className="text-2xl font-black tracking-tight text-slate-950">{isSignup ? 'Create your account' : 'Welcome back'}</h2>
            <p className="mt-1 text-sm text-slate-500">{isSignup ? 'Start managing your tasks.' : 'Login to continue to your board.'}</p>
          </div>

          {error && <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isSignup && (
              <Field label="Name">
                <input className={inputClass()} name="name" value={form.name} onChange={handleChange} placeholder="Aniket Gupta" />
              </Field>
            )}

            <Field label="Email">
              <input className={inputClass()} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </Field>

            <Field label="Password">
              <input className={inputClass()} type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" />
            </Field>

            <Button type="submit" loading={loading} className="w-full">
              {isSignup ? 'Sign up' : 'Login'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isSignup ? 'Already have an account?' : 'New here?'}{' '}
            <Link className="font-bold text-slate-950 hover:underline" to={isSignup ? '/login' : '/signup'}>
              {isSignup ? 'Login' : 'Create account'}
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
