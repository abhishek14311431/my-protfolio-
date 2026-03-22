import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const quotes = [
  {
    id: 'RFQ-90241',
    vendor: 'Apex Industrial Supply Co.',
    category: 'Manufacturing Equipment',
    amount: '$428,000',
    leadTime: '4 weeks',
    submittedOn: '2026-03-19',
    status: 'Approved',
  },
  {
    id: 'RFQ-90218',
    vendor: 'Orion Technical Components',
    category: 'Electronics',
    amount: '$126,450',
    leadTime: '2 weeks',
    submittedOn: '2026-03-20',
    status: 'Pending',
  },
  {
    id: 'RFQ-90177',
    vendor: 'Northgate Logistics Group',
    category: 'Freight Services',
    amount: '$86,900',
    leadTime: '6 days',
    submittedOn: '2026-03-17',
    status: 'Rejected',
  },
  {
    id: 'RFQ-90134',
    vendor: 'Helix Office Systems',
    category: 'Facility Infrastructure',
    amount: '$231,770',
    leadTime: '10 days',
    submittedOn: '2026-03-15',
    status: 'Approved',
  },
  {
    id: 'RFQ-90096',
    vendor: 'BluePeak Automation Ltd.',
    category: 'Automation and Controls',
    amount: '$302,980',
    leadTime: '3 weeks',
    submittedOn: '2026-03-14',
    status: 'Pending',
  },
  {
    id: 'RFQ-90042',
    vendor: 'Sable Engineering Partners',
    category: 'Consulting Services',
    amount: '$74,200',
    leadTime: '1 week',
    submittedOn: '2026-03-12',
    status: 'Rejected',
  },
]

const filterGroups = [
  {
    title: 'Department',
    options: ['Procurement', 'Operations', 'IT', 'Finance'],
  },
  {
    title: 'Region',
    options: ['North America', 'EMEA', 'APAC'],
  },
  {
    title: 'Priority',
    options: ['Critical', 'High', 'Standard'],
  },
]

function StatusBadge({ status }) {
  const tone = {
    Pending: 'border-blue-300/40 bg-blue-500/10 text-blue-100',
    Approved: 'border-cyan-300/40 bg-cyan-400/12 text-cyan-100',
    Rejected: 'border-slate-400/30 bg-slate-500/10 text-slate-200',
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${tone[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}

export default function RfqDashboard() {
  const [search, setSearch] = useState('')
  const [activeStatus, setActiveStatus] = useState('All')

  const filteredQuotes = useMemo(() => {
    const needle = search.trim().toLowerCase()

    return quotes.filter((quote) => {
      const statusMatch = activeStatus === 'All' || quote.status === activeStatus
      const searchMatch =
        needle.length === 0 ||
        quote.id.toLowerCase().includes(needle) ||
        quote.vendor.toLowerCase().includes(needle) ||
        quote.category.toLowerCase().includes(needle)

      return statusMatch && searchMatch
    })
  }, [search, activeStatus])

  return (
    <main className="rfq-shell min-h-screen px-4 py-5 sm:px-6 lg:px-10 xl:px-12">
      <section className="mx-auto w-full max-w-[2200px] rounded-[26px] border border-white/10 bg-slate-950/85 p-4 shadow-[0_25px_90px_rgba(9,20,48,0.55)] backdrop-blur-sm sm:p-6 xl:p-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-blue-200/70">Enterprise Procurement Suite</p>
              <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-white sm:text-4xl 2xl:text-5xl">
                RFQ Management Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-300">Request for Quotation operations and vendor decision tracking.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-lg border border-blue-300/35 bg-blue-500/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-blue-100 transition hover:bg-blue-500/20">
                Export Report
              </button>
              <button className="rounded-lg border border-cyan-300/40 bg-cyan-400/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-cyan-100 transition hover:bg-cyan-400/20">
                Create RFQ
              </button>
            </div>
          </div>
        </motion.header>

        <div className="mt-5 grid gap-5 xl:grid-cols-[320px,1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
          >
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-blue-100">Filter Sidebar</h2>

            <div className="mt-5">
              <p className="mb-3 text-xs uppercase tracking-[0.15em] text-slate-300">Status</p>
              <div className="flex flex-wrap gap-2">
                {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setActiveStatus(status)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      activeStatus === status
                        ? 'border-blue-200/80 bg-blue-500/18 text-blue-100'
                        : 'border-slate-500/35 bg-slate-700/25 text-slate-200 hover:border-blue-300/50 hover:text-blue-100'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {filterGroups.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-xs uppercase tracking-[0.15em] text-slate-300">{group.title}</p>
                  <div className="space-y-2">
                    {group.options.map((option) => (
                      <label key={option} className="flex items-center gap-2 text-sm text-slate-200">
                        <input type="checkbox" className="h-4 w-4 rounded border-slate-500 bg-slate-800 accent-blue-400" />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:p-5"
          >
            <div className="mb-4 grid gap-3 2xl:grid-cols-[1fr,auto]">
              <label className="group flex items-center gap-3 rounded-xl border border-slate-500/35 bg-slate-800/75 px-4 py-3 focus-within:border-blue-300/70">
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-slate-300 group-focus-within:text-blue-200" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="M13 13L17.5 17.5" strokeLinecap="round" />
                </svg>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  type="search"
                  placeholder="Search vendor, RFQ ID, or category"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
                />
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 2xl:w-[520px]">
                <article className="rounded-xl border border-blue-300/25 bg-blue-500/10 px-3 py-2 text-center">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-blue-100/70">Total RFQs</p>
                  <p className="mt-1 text-lg font-semibold text-blue-100">318</p>
                </article>
                <article className="rounded-xl border border-blue-300/25 bg-blue-500/10 px-3 py-2 text-center">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-blue-100/70">Pending</p>
                  <p className="mt-1 text-lg font-semibold text-blue-100">42</p>
                </article>
                <article className="rounded-xl border border-cyan-300/25 bg-cyan-500/10 px-3 py-2 text-center">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-cyan-100/70">Approved</p>
                  <p className="mt-1 text-lg font-semibold text-cyan-100">239</p>
                </article>
                <article className="rounded-xl border border-slate-400/25 bg-slate-500/10 px-3 py-2 text-center">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-200/70">Rejected</p>
                  <p className="mt-1 text-lg font-semibold text-slate-100">37</p>
                </article>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-600/35">
              <div className="rfq-table-scroll overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-700/60 text-left text-sm">
                  <thead className="bg-slate-800/90 text-xs uppercase tracking-[0.16em] text-blue-100/80">
                    <tr>
                      <th className="px-4 py-3 font-semibold">RFQ ID</th>
                      <th className="px-4 py-3 font-semibold">Vendor</th>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Quoted Amount</th>
                      <th className="px-4 py-3 font-semibold">Lead Time</th>
                      <th className="px-4 py-3 font-semibold">Submitted</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-700/60 bg-slate-900/75">
                    {filteredQuotes.map((quote, index) => (
                      <motion.tr
                        key={quote.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="transition hover:bg-blue-500/10"
                      >
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-blue-100">{quote.id}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-white">{quote.vendor}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-200">{quote.category}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold text-white">{quote.amount}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-200">{quote.leadTime}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-300">{quote.submittedOn}</td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <StatusBadge status={quote.status} />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>
        </div>
      </section>
    </main>
  )
}
