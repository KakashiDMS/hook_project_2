import { useState } from 'react';

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toLocaleUpperCase())
    .join('');
}

function ContactCard({ contact, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="contact-card">
      {contact.image && !imageFailed ? (
        <img
          className="contact-avatar"
          src={contact.image}
          alt=""
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="contact-avatar avatar-fallback" aria-hidden="true">
          {getInitials(contact.fullName)}
        </div>
      )}
      <div className="contact-details">
        <h3>{contact.fullName}</h3>
        <a href={`mailto:${contact.email}`} className="contact-email">{contact.email}</a>
        <p className="contact-phone">
          {contact.phoneNumber || <span className="muted">No phone number</span>}
        </p>
      </div>
      <div className="card-actions">
        <button
          type="button"
          className="icon-button"
          onClick={() => onEdit(contact)}
          aria-label={`Edit ${contact.fullName}`}
          title="Edit contact"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m13.8 3.2 3 3L7.1 16H4v-3.1l9.8-9.7Z" />
            <path d="m11.9 5.1 3 3M4 16h12" />
          </svg>
        </button>
        <button
          type="button"
          className="icon-button delete-button"
          onClick={() => onDelete(contact.id)}
          aria-label={`Delete ${contact.fullName}`}
          title="Delete contact"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4.5 6h11M8 6V4h4v2m2.5 0-.7 10H6.2L5.5 6m2.8 2.5v5m3.4-5v5" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default ContactCard;
