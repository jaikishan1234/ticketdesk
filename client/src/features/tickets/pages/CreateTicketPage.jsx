import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft } from 'lucide-react'
import TicketForm from '../components/TicketForm.jsx'
import { useTicketMutations } from '../hooks/useTicketMutations.js'

const CreateTicketPage = () => {
  const { create, isCreating } = useTicketMutations()
  const navigate = useNavigate()

  const handleCreate = async (values) => {
    await create(values)
    toast.success('Ticket created successfully.')
    navigate('/tickets', { replace: true })
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/tickets"
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#6B6355] transition hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Tickets
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1F1B16] sm:text-3xl">
          Create Ticket
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
          Describe the issue you need help with. New tickets start as Open.
        </p>
      </div>

      <section className="max-w-3xl rounded-2xl border border-[#EADFC8] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)] sm:p-8">
        <TicketForm
          submitLabel="Create ticket"
          isSubmitting={isCreating}
          onSubmit={handleCreate}
          cancelTo="/tickets"
        />
      </section>
    </div>
  )
}

export default CreateTicketPage
