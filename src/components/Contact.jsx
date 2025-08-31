// src/components/Contact.jsx
import React, { useEffect, useState } from "react";

const EMAIL_DELAY = 400; // ms
const STORAGE_KEY = "contactForm_v1";

export default function Contact() {
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");

  const [emailDebounced, setEmailDebounced] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setEmailDebounced(emailInput), EMAIL_DELAY);
    return () => clearTimeout(t);
  }, [emailInput]);

  // track if user has tried to submit
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const errors = {};
  if (submittedOnce) {
    if (!name.trim()) errors.name = "Name is required.";
    if (emailDebounced && !/^\S+@\S+\.\S+$/.test(emailDebounced))
      errors.email = "Enter a valid email.";
    if (!message.trim()) errors.message = "Message is required.";
  }

  const emailHint =
    emailInput && !emailDebounced
      ? "Validating email…"
      : emailInput && !errors.email
      ? "Looks good ✔"
      : emailInput && errors.email
      ? "Example: you@example.com"
      : "";

  const [hasSavedNotice, setHasSavedNotice] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved?.name || saved?.email || saved?.message) {
          setName(saved.name ?? "");
          setEmailInput(saved.email ?? "");
          setMessage(saved.message ?? "");
          setHasSavedNotice(true);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    const payload = { name, email: emailInput, message };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [name, emailInput, message]);

  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedOnce(true);

    const finalEmailValid = /^\S+@\S+\.\S+$/.test(emailInput);
    const currentErrors = {
      ...(name.trim() ? {} : { name: "Name is required." }),
      ...(finalEmailValid ? {} : { email: "Enter a valid email." }),
      ...(message.trim() ? {} : { message: "Message is required." }),
    };

    if (Object.keys(currentErrors).length > 0) {
      setEmailDebounced(emailInput);
      return;
    }

    setSubmittedName(name); 
    setShowModal(true);
    setHasSavedNotice(false);

    // clear inputs after success 
    setName("");
    setEmailInput("");
    setMessage("");

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="animate-slide">Contact</h2>

        {hasSavedNotice && (
          <div className="saved-banner pulse" role="status">
            You have unsent message data saved!
          </div>
        )}

        <div className="contact-grid">
          {/* FORM */}
          <form
            className="contact-form card fade-in-up"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-row">
              <label htmlFor="name">
                Name <span className="req">*</span>
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="error shake">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-row">
              <label htmlFor="email">
                Email <span className="req">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "email-error" : emailHint ? "email-hint" : undefined
                }
              />
              {errors.email && (
                <p id="email-error" className="error shake">
                  {errors.email}
                </p>
              )}
              {!errors.email && emailHint && (
                <p id="email-hint" className="hint fade-in">{emailHint}</p>
              )}
            </div>

            <div className="form-row">
              <label htmlFor="message">
                Message <span className="req">*</span>
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="What would you like to say?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="error shake">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary bounce-hover">
              Send Message
            </button>
          </form>

          {/* LIVE PREVIEW */}
          <div className="live-preview card fade-in-up delay-1">
            <div className="lp-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="lp-body">
              <p className="lp-greeting">
                {name ? `👋 Hi ${name}!` : "👋 Hi there!"}
              </p>
              <p className="lp-sub">
                {emailInput
                  ? `We’ll reach you at ${emailInput}.`
                  : "Add your email to stay in touch."}
              </p>
              <div className="lp-message">
                {message ? (
                  <span>
                    {message}
                    {message.length > 60 ? " ✨" : " 🙂"}
                  </span>
                ) : (
                  <span className="lp-placeholder fade-in">
                    Your message preview will appear here…
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* THANK-YOU MODAL */}
      {showModal && (
        <>
          <div
            className="modal-backdrop"
            onClick={() => setShowModal(false)}
          />
          <div className="modal pop-in">
            <div className="confetti">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={i} style={{ "--i": i }} />
              ))}
            </div>
            <h3>Thank you, {submittedName}! 🎉</h3>
            <p>Your message was sent.</p>
            <button
              className="btn-secondary bounce-hover"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </>
      )}
    </section>
  );
}
