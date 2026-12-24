export default function ZoneInfo({ zone }) {
  return (
    <aside className="zone-info" key={zone.id} aria-label={`Información de ${zone.name}`}>
      <p className="zone-info__tag">{zone.tag}</p>
      <h2 className="zone-info__title">{zone.title}</h2>
      <p className="zone-info__desc">{zone.description}</p>
      <ul className="zone-info__facts">
        {zone.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </aside>
  )
}
