import './ViewToggle.css'

function StackIcon() {
  return (
    <svg viewBox="0 0 22 21" width="22" height="21" aria-hidden="true">
      <rect x="0.5" y="0.5" width="21" height="7" rx="1" />
      <rect x="0.5" y="13.5" width="21" height="7" rx="1" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg viewBox="0 0 22.1 21.3" width="22" height="21" aria-hidden="true">
      <rect x="0.5" y="0.5" width="9.214" height="8.429" rx="2" />
      <rect x="12.29" y="0.5" width="9.214" height="8.429" rx="2" />
      <rect x="0.5" y="12.29" width="9.214" height="8.429" rx="2" />
      <rect x="12.29" y="12.29" width="9.214" height="8.429" rx="2" />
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
