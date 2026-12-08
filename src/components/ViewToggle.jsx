import './ViewToggle.css'

function StackIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <circle cx="4.5" cy="4.5" r="0.95" />
      <circle cx="7" cy="4.5" r="0.95" />
      <circle cx="9.5" cy="4.5" r="0.95" />
      <circle cx="12" cy="4.5" r="0.95" />
      <circle cx="14.5" cy="4.5" r="0.95" />
      <circle cx="17" cy="4.5" r="0.95" />
      <circle cx="19.5" cy="4.5" r="0.95" />
      <circle cx="4.5" cy="7" r="0.95" />
      <circle cx="7" cy="7" r="0.95" />
      <circle cx="9.5" cy="7" r="0.95" />
      <circle cx="12" cy="7" r="0.95" />
      <circle cx="14.5" cy="7" r="0.95" />
      <circle cx="17" cy="7" r="0.95" />
      <circle cx="19.5" cy="7" r="0.95" />
      <circle cx="4.5" cy="9.5" r="0.95" />
      <circle cx="7" cy="9.5" r="0.95" />
      <circle cx="9.5" cy="9.5" r="0.95" />
      <circle cx="12" cy="9.5" r="0.95" />
      <circle cx="14.5" cy="9.5" r="0.95" />
      <circle cx="17" cy="9.5" r="0.95" />
      <circle cx="19.5" cy="9.5" r="0.95" />
      <circle cx="4.5" cy="14.5" r="0.95" />
      <circle cx="7" cy="14.5" r="0.95" />
      <circle cx="9.5" cy="14.5" r="0.95" />
      <circle cx="12" cy="14.5" r="0.95" />
      <circle cx="14.5" cy="14.5" r="0.95" />
      <circle cx="17" cy="14.5" r="0.95" />
      <circle cx="19.5" cy="14.5" r="0.95" />
      <circle cx="4.5" cy="17" r="0.95" />
      <circle cx="7" cy="17" r="0.95" />
      <circle cx="9.5" cy="17" r="0.95" />
      <circle cx="12" cy="17" r="0.95" />
      <circle cx="14.5" cy="17" r="0.95" />
      <circle cx="17" cy="17" r="0.95" />
      <circle cx="19.5" cy="17" r="0.95" />
      <circle cx="4.5" cy="19.5" r="0.95" />
      <circle cx="7" cy="19.5" r="0.95" />
      <circle cx="9.5" cy="19.5" r="0.95" />
      <circle cx="12" cy="19.5" r="0.95" />
      <circle cx="14.5" cy="19.5" r="0.95" />
      <circle cx="17" cy="19.5" r="0.95" />
      <circle cx="19.5" cy="19.5" r="0.95" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <circle cx="4.5" cy="4.5" r="0.95" />
      <circle cx="7" cy="4.5" r="0.95" />
      <circle cx="9.5" cy="4.5" r="0.95" />
      <circle cx="14.5" cy="4.5" r="0.95" />
      <circle cx="17" cy="4.5" r="0.95" />
      <circle cx="19.5" cy="4.5" r="0.95" />
      <circle cx="4.5" cy="7" r="0.95" />
      <circle cx="7" cy="7" r="0.95" />
      <circle cx="9.5" cy="7" r="0.95" />
      <circle cx="14.5" cy="7" r="0.95" />
      <circle cx="17" cy="7" r="0.95" />
      <circle cx="19.5" cy="7" r="0.95" />
      <circle cx="4.5" cy="9.5" r="0.95" />
      <circle cx="7" cy="9.5" r="0.95" />
      <circle cx="9.5" cy="9.5" r="0.95" />
      <circle cx="14.5" cy="9.5" r="0.95" />
      <circle cx="17" cy="9.5" r="0.95" />
      <circle cx="19.5" cy="9.5" r="0.95" />
      <circle cx="4.5" cy="14.5" r="0.95" />
      <circle cx="7" cy="14.5" r="0.95" />
      <circle cx="9.5" cy="14.5" r="0.95" />
      <circle cx="14.5" cy="14.5" r="0.95" />
      <circle cx="17" cy="14.5" r="0.95" />
      <circle cx="19.5" cy="14.5" r="0.95" />
      <circle cx="4.5" cy="17" r="0.95" />
      <circle cx="7" cy="17" r="0.95" />
      <circle cx="9.5" cy="17" r="0.95" />
      <circle cx="14.5" cy="17" r="0.95" />
      <circle cx="17" cy="17" r="0.95" />
      <circle cx="19.5" cy="17" r="0.95" />
      <circle cx="4.5" cy="19.5" r="0.95" />
      <circle cx="7" cy="19.5" r="0.95" />
      <circle cx="9.5" cy="19.5" r="0.95" />
      <circle cx="14.5" cy="19.5" r="0.95" />
      <circle cx="17" cy="19.5" r="0.95" />
      <circle cx="19.5" cy="19.5" r="0.95" />
    </svg>
  )
}

export default function ViewToggle({ layout, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Project layout">
      <button
        type="button"
        aria-pressed={layout === 'stack'}
        aria-label="Stacked view"
        title="Stacked view"
        onClick={() => onChange('stack')}
      >
        <StackIcon />
      </button>
      <button
        type="button"
        aria-pressed={layout === 'grid'}
        aria-label="Grid view"
        title="Grid view"
        onClick={() => onChange('grid')}
      >
        <GridIcon />
      </button>
    </div>
  )
}
