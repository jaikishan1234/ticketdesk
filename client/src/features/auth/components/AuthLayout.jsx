import { Ticket } from 'lucide-react'
import illustration from '../../../assets/auth-illustration.png'

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6EFE3] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#EADFC8] bg-white shadow-[0_24px_60px_-36px_rgba(31,27,22,0.35)] lg:min-h-[680px] lg:grid-cols-2 lg:rounded-[2.5rem]">
        <aside className="hidden flex-col bg-[#FFF4DC] px-10 py-12 lg:flex xl:px-14">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFC93C] text-[#1F1B16]">
              <Ticket className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-[#1F1B16]">
              TicketDesk
            </span>
          </div>

          <div className="mt-12 max-w-md">
            <h2 className="text-[2.5rem] font-extrabold leading-[1.08] tracking-tight text-[#1F1B16] xl:text-[2.75rem]">
              Support that feels effortless.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5548]">
              Raise tickets, follow their progress and get help from the team — all in one
              friendly place.
            </p>
          </div>

          <div className="mt-auto pt-10">
            <img
              src={illustration}
              alt="TicketDesk mascot working on a laptop while a ticket moves from In Progress to Resolved"
              className="w-full rounded-3xl object-cover"
            />
            <p className="mt-6 text-sm font-medium text-[#6B6355]">
              Every ticket, one step closer to done.
            </p>
          </div>
        </aside>

        <main className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 lg:py-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC93C] text-[#1F1B16]">
                <Ticket className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[#1F1B16]">
                TicketDesk
              </span>
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AuthLayout
