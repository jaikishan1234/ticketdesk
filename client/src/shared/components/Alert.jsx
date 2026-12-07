const TONES = {
  error: {
    className: 'border-[#F4C7C3] bg-[#FEF3F2] text-[#B42318]',
    role: 'alert',
  },
  success: {
    className: 'border-[#ABEFC6] bg-[#ECFDF3] text-[#067647]',
    role: 'status',
  },
}

const Alert = ({ tone = 'error', children }) => {
  const { className, role } = TONES[tone] ?? TONES.error

  return (
    <div
      role={role}
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${className}`}
    >
      {children}
    </div>
  )
}

export default Alert
