/** Notebook-style flow diagram: hand-drawn step cards joined by arrows, with a pulse that walks the flow */
function StepCard({ step, index }) {
  return (
    <div
      className={`flow-step${step.mine ? ' flow-step--mine' : ''}`}
      style={{ '--step': index }}
    >
      <span className="flow-step-num">{String(index + 1).padStart(2, '0')}</span>
      <span className="flow-step-label">{step.label}</span>
      {step.sub && <span className="flow-step-sub">{step.sub}</span>}
    </div>
  );
}

export default function FlowDiagram({ caption, steps, size = 'default' }) {
  return (
    <figure className={`flow flow--${size}`} style={{ '--steps': steps.length }}>
      <ol className="flow-track">
        {steps.map((step, i) => (
          <li key={step.label ?? i} className="flow-item">
            {step.parallel ? (
              <div className="flow-parallel" style={{ '--step': i }}>
                {step.parallel.map((branch) => (
                  <div key={branch.label} className="flow-step flow-step--branch" style={{ '--step': i }}>
                    <span className="flow-step-label">{branch.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <StepCard step={step} index={i} />
            )}
            {i < steps.length - 1 && (
              <span className="flow-arrow" aria-hidden="true" style={{ '--step': i }}>
                <svg viewBox="0 0 40 12" preserveAspectRatio="none">
                  <path d="M1 6 C 12 3, 26 9, 37 6" fill="none" />
                  <path d="M31 2 L 38 6 L 31 10" fill="none" />
                </svg>
              </span>
            )}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="flow-caption">{caption}</figcaption>}
    </figure>
  );
}
