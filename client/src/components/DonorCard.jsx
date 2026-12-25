export default function DonorCard({ donor, onContact, contactingId, canRequestContact }) {
  return (
    <article className="card donor-card">
      <div>
        <span className="badge badge-red">{donor.bloodGroup}</span>{' '}
        <span className={`badge ${donor.available ? 'badge-ok' : 'badge-muted'}`}>
          {donor.available ? 'Available' : 'Unavailable'}
        </span>
      </div>
      <h3>{donor.name}</h3>
      <p className="muted">
        {donor.city}
        {donor.area ? ` · ${donor.area}` : ''}
      </p>
      <p className="muted">Phone is hidden until you request it with donor consent.</p>
      {canRequestContact ? (
        <button className="btn btn-outline" type="button" disabled={contactingId === donor.id} onClick={() => onContact(donor.id)}>
          {contactingId === donor.id ? 'Requesting…' : 'Request contact'}
        </button>
      ) : (
        <p className="muted">Log in to request this donor’s contact details.</p>
      )}
    </article>
  );
}
