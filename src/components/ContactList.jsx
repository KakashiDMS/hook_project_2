import ContactCard from './ContactCard.jsx';

function ContactList({ contacts, search, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h3>{search ? 'No people found' : 'Your list is still quiet'}</h3>
        <p>
          {search
            ? 'Try another name or check your spelling.'
            : 'Add your first contact and start building your circle.'}
        </p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;
