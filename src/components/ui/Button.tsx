import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

const styles: Record<Variant, string> = {
  primary: 'bg-boosta-blue text-white hover:bg-blue-700 disabled:bg-slate-300',
  secondary: 'bg-boosta-sky text-boosta-blue hover:bg-blue-100 disabled:bg-slate-100 disabled:text-slate-400',
  ghost: 'bg-transparent text-boosta-blue hover:bg-slate-100 disabled:text-slate-300',
  danger: 'bg-red-50 text-red-600 hover:bg-red-100 disabled:text-slate-300',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  full?: boolean
}

export function Button({ variant = 'primary', full, className = '', children, ...rest }: Props) {
  return (
    <button
      className={`px-4 py-3 rounded-xl font-semibold text-sm transition-colors disabled:cursor-not-allowed ${styles[variant]} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
