import { Inbox } from 'lucide-react'

const TicketsPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight text-[#1F1B16] sm:text-3xl">
        My Tickets
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
        Every request you raise will live here, along with the latest status and replies from the
        support team.
      </p>
    </div>

    <section className="rounded-2xl border border-[#EADFC8] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)] sm:p-8">
      <div className="flex flex-col items-center rounded-xl border border-dashed border-[#DDD3BF] bg-[#FFF9EE] px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DC] text-[#1F1B16]">
          <Inbox className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-base font-bold text-[#1F1B16]">Your tickets will appear here</h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B6355]">
          Creating, viewing and tracking your own tickets is coming in the next phase. This space
          is ready for it.
        </p>
      </div>
    </section>
  </div>
)

export default TicketsPage
