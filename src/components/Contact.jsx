import { useState } from "react";
import { useAudio } from "../context/SoundContext";

// No backend: "Send" opens the visitor's own email app with the message filled in.
export const Contact = ({ profile, onShowToast }) => {
  const [form, setForm] = useState({ name: "", scope: "", message: "" });
  const { playSynth } = useAudio();

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.email).then(
      () => {
        onShowToast(`Copied ${profile.email} to clipboard!`);
        playSynth(850, "sine", 0.05);
      },
      () => onShowToast(profile.email),
    );
  };

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Project enquiry${form.scope ? `: ${form.scope}` : ""}`;
    const body = `${form.message}\n\n${form.name ? `— ${form.name}` : ""}`.trim();
    playSynth(950, "triangle", 0.1);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact" id="contact" data-section-title="CONTACT">
      <div className="contact__grid">
        <div className="contact__intro">
          <p className="section-label">Contact — 007</p>
          <h2 className="contact__title">
            <span>LET'S BUILD</span><br />
            <span>YOUR</span><br />
            <span>BRAND.</span>
          </h2>

          <div className="contact__actions mt-8">
            <button type="button" className="copy-email-btn" onClick={handleCopy} data-cursor="COPY">
              <span className="icon" aria-hidden="true">📋</span>
              <span>Copy email address</span>
            </button>
          </div>

          <div className="contact__links mt-8">
            {profile.socials.map((s) => (
              <a key={s.name} className="nav-action-btn" href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <div className="contact__form-panel">
          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="contact-form__eyebrow">Write to me</p>
            <label className="contact-field">
              <span className="contact-field__label">Your name</span>
              <input type="text" autoComplete="name" value={form.name} onChange={update("name")} placeholder="Your name" />
            </label>
            <label className="contact-field">
              <span className="contact-field__label">What do you need?</span>
              <input type="text" value={form.scope} onChange={update("scope")} placeholder="Logo, logo animation, website…" />
            </label>
            <label className="contact-field">
              <span className="contact-field__label">Message</span>
              <textarea rows="4" required value={form.message} onChange={update("message")} placeholder="Tell me about your project…"></textarea>
            </label>
            <button type="submit" className="contact-form__submit" data-cursor="SEND">
              <span>Open in email app</span>
              <span aria-hidden="true">→</span>
            </button>
            <p className="contact-form__note">This opens your email app with the message ready to send to {profile.email}.</p>
          </form>
        </div>
      </div>
    </section>
  );
};
