import { useForm, ValidationError } from '@formspree/react';
import { email } from '../data/content';

function Contact() {
  const [state, handleSubmit] = useForm('mojjvyze');

  return (
    <div className="wrap page">
      <h1>Contact</h1>
      {state.succeeded ? (
        <p role="status">Message sent successfully. I'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <p className="send-to">To: <a href={`mailto:${email}`}>{email}</a></p>

          <label htmlFor="name">Your name</label>
          <input id="name" type="text" name="name" autoComplete="name" required />
          <ValidationError prefix="Name" field="name" errors={state.errors} />

          <label htmlFor="email">Your email</label>
          <input id="email" type="email" name="email" autoComplete="email" required />
          <ValidationError prefix="Email" field="email" errors={state.errors} />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="7" required />
          <ValidationError prefix="Message" field="message" errors={state.errors} />

          <ValidationError errors={state.errors} />
          <button type="submit" disabled={state.submitting}>{state.submitting ? 'Sending...' : 'Send message'}</button>
        </form>
      )}
    </div>
  );
}

export default Contact;
