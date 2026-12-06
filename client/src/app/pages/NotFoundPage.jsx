import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#F6EFE3] px-4 py-8">
    <div className="w-full max-w-md rounded-[2rem] border border-[#EADFC8] bg-white p-8 text-center sm:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08A2E]">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1F1B16]">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#6B6355]">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-[#FFC93C] px-6 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
      >
        Back to TicketDesk
      </Link>
    </div>
  </div>
)

export default NotFoundPage
