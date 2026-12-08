import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Inbox, Menu, Ticket, X } from 'lucide-react'
import LogoutButton from '../../features/auth/components/LogoutButton.jsx'
import { useAuth } from '../../features/auth/hooks/useAuth.js'

const ROLE_NAVIGATION = {
  user: [{ label: 'My Tickets', to: '/tickets', icon: Ticket }],
  admin: [{ label: 'All Tickets', to: '/admin/tickets', icon: Inbox }],
}

const ROLE_LABELS = {
  user: 'User',
  admin: 'Administrator',
}

const getPageTitle = (pathname) => {
  if (pathname === '/tickets') {
    return 'My Tickets'
  }

  if (pathname === '/tickets/new') {
    return 'Create Ticket'
  }

  if (pathname.startsWith('/tickets/')) {
    return pathname.endsWith('/edit') ? 'Edit Ticket' : 'Ticket Details'
  }

  if (pathname === '/admin/tickets') {
    return 'All Tickets'
  }

  if (pathname.startsWith('/admin/tickets/')) {
    return 'Ticket Details'
  }

  return 'Dashboard'
}

const getInitials = (name) => {
  const initials = (name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return initials || 'TD'
}

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 ${
    isActive
      ? 'bg-[#FFC93C] text-[#1F1B16] focus-visible:ring-[#1F1B16]'
      : 'text-[#D8D1C4] hover:bg-white/10 hover:text-white focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1B16]'
  }`

const DashboardLayout = () => {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const navigation = ROLE_NAVIGATION[user?.role] ?? []
  const pageTitle = getPageTitle(pathname)
  const roleLabel = ROLE_LABELS[user?.role] ?? 'User'
  const homePath = navigation[0]?.to ?? '/'

  const closeSidebar = () => setIsSidebarOpen(false)

  useEffect(() => {
    if (!isSidebarOpen) {
      return
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSidebarOpen])

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6EFE3] lg:flex">
      {isSidebarOpen ? (
        <div
          className="fixed inset-0 z-40 bg-[#1F1B16]/50 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      ) : null}

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#1F1B16] transition-transform duration-200 ease-out lg:sticky lg:inset-y-auto lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-4 pt-6">
          <Link
            to={homePath}
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1B16]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC93C] text-[#1F1B16]">
              <Ticket className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-white">TicketDesk</span>
          </Link>
          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#D8D1C4] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1B16] lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Dashboard" className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C8577]">
            Workspace
          </p>
          <ul className="space-y-1">
            {navigation.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <NavLink to={to} onClick={closeSidebar} className={navLinkClass}>
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 px-4 py-4">
          <div className="flex items-center gap-3 px-2 pb-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4DC] text-sm font-bold text-[#1F1B16]"
              aria-hidden="true"
            >
              {getInitials(user?.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
              <p className="truncate text-xs text-[#B7AE9C]">{user?.email}</p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-2">
            <LogoutButton variant="sidebar" />
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[#EADFC8] bg-[#F6EFE3]/95 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open navigation"
              aria-controls="dashboard-sidebar"
              aria-expanded={isSidebarOpen}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <nav aria-label="Breadcrumb" className="min-w-0">
              <ol className="flex items-center gap-2">
                <li className="hidden text-sm text-[#8C8577] sm:block">TicketDesk</li>
                <li className="hidden text-sm text-[#C9BFA9] sm:block" aria-hidden="true">
                  /
                </li>
                <li
                  className="truncate text-base font-bold text-[#1F1B16]"
                  aria-current="page"
                >
                  {pageTitle}
                </li>
              </ol>
            </nav>

            <div className="ml-auto flex items-center gap-3">
              <span className="hidden rounded-full bg-[#FFF4DC] px-3 py-1 text-xs font-bold text-[#8A6A18] ring-1 ring-[#EADFC8] ring-inset sm:inline-flex">
                {roleLabel}
              </span>
              <div className="flex items-center gap-2">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F1B16] text-xs font-bold text-[#FFC93C]"
                  aria-hidden="true"
                >
                  {getInitials(user?.name)}
                </span>
                <span className="hidden max-w-[12rem] truncate text-sm font-semibold text-[#1F1B16] sm:block">
                  {user?.name}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
