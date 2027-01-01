import { Link, Outlet } from 'react-router'

export function AppLayout() {
  return (
    <div className="px-gutter mx-auto max-w-6xl pb-12">
      <header className="py-7 sm:py-10">
        <Link
          to="/games"
          className="inline-flex items-center gap-3 rounded-lg text-2xl font-black tracking-tight sm:text-3xl"
        >
          <svg aria-hidden="true" viewBox="0 0 56 48" className="w-12">
            <path
              fill="currentColor"
              d="M2 3Q8 14 19 11H37Q48 14 54 3Q57 19 46 23V28A18 18 0 0 1 10 28V23Q-1 19 2 3"
            />
            <ellipse cx="28" cy="35" rx="14" ry="9" fill="#ff9676" />
            {[21, 35].map((x) => (
              <g key={x}>
                <circle cx={x} cy="21" r="3" fill="white" />
                <circle cx={x} cy="35" r="2.5" fill="currentColor" />
              </g>
            ))}
          </svg>
          <span>
            Bull <span className="text-coral">Games</span>
          </span>
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
