export function RecentActivityCard({ activities }) {
  return (
    <section aria-label="Recent activity">
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-charcoal">
        Recent Activity
      </h2>

      <ul className="divide-y divide-stone-line border-t border-b border-stone-line">
        {activities.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div className="flex items-baseline gap-3">
              <span
                className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-forest"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-charcoal">{item.title}</p>
                <p className="mt-0.5 text-sm text-muted-light">{item.description}</p>
              </div>
            </div>
            <p className="shrink-0 pl-4.5 text-sm text-muted-light sm:pl-0">
              {item.time}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
