import { useEffect, useMemo, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';
import SearchBar from './components/SearchBar.jsx';

const STORAGE_KEY = 'contact-list-contacts';

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [editingContact, setEditingContact] = useState(null);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      const savedContacts = window.localStorage.getItem(STORAGE_KEY);
      if (savedContacts) {
        const parsedContacts = JSON.parse(savedContacts);
        if (!Array.isArray(parsedContacts)) {
          throw new Error('Saved contacts are not in the expected format.');
        }
        setContacts(parsedContacts);
      }
      setStorageReady(true);
    } catch (error) {
      setStorageError(`Could not load saved contacts: ${error.message}`);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
      setStorageError('');
    } catch (error) {
      setStorageError(`Could not save your contacts: ${error.message}`);
    }
  }, [contacts, storageReady]);

  const visibleContacts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return contacts
      .filter((contact) =>
        contact.fullName.toLocaleLowerCase().includes(normalizedSearch),
      )
      .sort((first, second) => {
        const comparison = first.fullName.localeCompare(second.fullName, undefined, {
          sensitivity: 'base',
        });
        return sortOrder === 'asc' ? comparison : -comparison;
      });
  }, [contacts, search, sortOrder]);

  function saveContact(contactDetails) {
    if (editingContact) {
      setContacts((currentContacts) =>
        currentContacts.map((contact) =>
          contact.id === editingContact.id
            ? { ...contact, ...contactDetails }
            : contact,
        ),
      );
      setEditingContact(null);
      return;
    }

    setContacts((currentContacts) => [
      ...currentContacts,
      { ...contactDetails, id: crypto.randomUUID() },
    ]);
  }

  function deleteContact(id) {
    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== id),
    );
    if (editingContact?.id === id) setEditingContact(null);
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="brand-name">people</span>
        <span className="header-note">Your people, all in one place</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR PERSONAL ADDRESS BOOK</p>
        <h1>Good connections<br />start <span>right here.</span></h1>
        <p className="welcome-copy">
          Keep the important people in your life close and easy to find.
        </p>
      </section>

      {storageError && (
        <div className="storage-message" role="alert">
          {storageError}
        </div>
      )}

      <div className="workspace">
        <aside className="form-panel">
          <div className="panel-heading">
            <span className="panel-icon" aria-hidden="true">
              {editingContact ? '✎' : '+'}
            </span>
            <div>
              <p className="eyebrow">{editingContact ? 'MAKE A CHANGE' : 'GROW YOUR CIRCLE'}</p>
              <h2>{editingContact ? 'Edit contact' : 'Add a contact'}</h2>
            </div>
          </div>
          <ContactForm
            key={editingContact?.id ?? 'new-contact'}
            contact={editingContact}
            onSubmit={saveContact}
            onCancel={() => setEditingContact(null)}
          />
        </aside>

        <section className="contacts-panel" aria-labelledby="contacts-title">
          <div className="contacts-heading">
            <div>
              <p className="eyebrow">THE PEOPLE YOU KNOW</p>
              <h2 id="contacts-title">Your contacts <span className="count">{contacts.length}</span></h2>
            </div>
            <button
              className="sort-button"
              type="button"
              onClick={() => setSortOrder((order) => (order === 'asc' ? 'desc' : 'asc'))}
              aria-label={`Sort ${sortOrder === 'asc' ? 'Z to A' : 'A to Z'}`}
            >
              <span aria-hidden="true">{sortOrder === 'asc' ? '↑' : '↓'}</span>
              {sortOrder === 'asc' ? 'A – Z' : 'Z – A'}
            </button>
          </div>

          <SearchBar value={search} onChange={setSearch} />

          <ContactList
            contacts={visibleContacts}
            search={search}
            onEdit={setEditingContact}
            onDelete={deleteContact}
          />
        </section>
      </div>
      <footer className="page-footer">Made for the people who make life, life.</footer>
    </main>
  );
}

export default App;
