/**
 * Functionality: Reusable UI button component with various styles and states.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
const variants = {
  primary: 'bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-300',
  secondary: 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 focus:ring-slate-200',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-200',
  ghost: 'text-slate-600 hover:bg-slate-100 focus:ring-slate-200',
}

export default function Button({ children, className = '', variant = 'primary', loading = false, disabled = false, ...props }) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? 'Please wait...' : children}
    </button>
  )
}
