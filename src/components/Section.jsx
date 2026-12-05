export default function Section({ i, id, label, title, meta, children }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`h-${id}`}>
      <div className="sec-head" data-r>
        <span className="mono marker"><b>{String(i).padStart(2, '0')}</b> // {label.toUpperCase()}</span>
        <i className="rule" />
        {meta && <span className="mono muted">{meta}</span>}
      </div>
      <h2 id={`h-${id}`} className="mask" data-r><span>{title}</span></h2>
      {children}
    </section>
  )
}
