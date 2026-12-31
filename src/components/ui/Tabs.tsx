export interface TabOption<T extends string> {
  id: T
  label: string
}

export function Tabs<T extends string>({
  tabs,
  active,
  onSelect,
  label,
  idPrefix,
}: {
  tabs: TabOption<T>[]
  active: T
  onSelect: (id: T) => void
  label: string
  idPrefix: string
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex flex-wrap items-center gap-sm max-md:grid max-md:grid-cols-3"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${tab.id}`}
          aria-selected={active === tab.id}
          aria-controls={`${idPrefix}-panel-${tab.id}`}
          onClick={() => onSelect(tab.id)}
          className={`min-h-11 px-md py-xs rounded-md border-2 border-ink font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
            active === tab.id
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-lowest text-ink'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
