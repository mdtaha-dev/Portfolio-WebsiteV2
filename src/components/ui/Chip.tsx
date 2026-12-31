export function Chip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-md py-xs rounded-sm border-2 border-ink bg-surface-container-lowest font-label text-label-md text-ink">
      {label}
    </span>
  )
}
