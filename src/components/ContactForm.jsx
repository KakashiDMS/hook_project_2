import { useState } from 'react';

const emptyForm = {
  fullName: '',
  email: '',
  phoneNumber: '',
  image: '',
};

function ContactForm({ contact, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...(contact ?? {}),
  }));
  const [error, setError] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    if (error) setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setError('Please enter a name and email address.');
      return;
    }

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim(),
      image: form.image.trim(),
    });
    setForm(emptyForm);
    setError('');
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="fullName">Full name <span>*</span></label>
      <input
        id="fullName"
        name="fullName"
        type="text"
        autoComplete="name"
        placeholder="e.g. Alex Morgan"
        value={form.fullName}
        onChange={updateField}
        required
      />

      <label htmlFor="email">Email address <span>*</span></label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="alex@example.com"
        value={form.email}
        onChange={updateField}
        required
      />

      <label htmlFor="phoneNumber">Phone number</label>
      <input
        id="phoneNumber"
        name="phoneNumber"
        type="tel"
        autoComplete="tel"
        placeholder="+1 (555) 000-0000"
        value={form.phoneNumber}
        onChange={updateField}
      />

      <label htmlFor="image">Photo URL <span className="optional">(optional)</span></label>
      <input
        id="image"
        name="image"
        type="url"
        placeholder="https://..."
        value={form.image}
        onChange={updateField}
      />

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="form-actions">
        <button className="primary-button" type="submit">
          {contact ? 'Save changes' : 'Add contact'}
          <span aria-hidden="true">↗</span>
        </button>
        {contact && (
          <button className="cancel-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
      <p className="required-note"><span>*</span> Required fields</p>
    </form>
  );
}

export default ContactForm;
