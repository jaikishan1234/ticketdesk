import LogoutButton from '../../auth/components/LogoutButton.jsx'
import { useAuth } from '../../auth/hooks/useAuth.js'

const AdminTicketsPage = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-[#F6EFE3] px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-3xl rounded-[2rem] border border-[#EADFC8] bg-white p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08A2E]">
              TicketDesk Admin
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1F1B16]">
              All Tickets
            </h1>
            <p className="mt-2 text-sm text-[#6B6355]">
              Signed in as {user?.name} (administrator).
            </p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-[#DDD3BF] bg-[#FFF9EE] p-8 text-center">
          <p className="font-semibold text-[#1F1B16]">The admin dashboard is coming next.</p>
          <p className="mt-2 text-sm text-[#6B6355]">
            This is a temporary destination while the admin features are being built.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminTicketsPage
