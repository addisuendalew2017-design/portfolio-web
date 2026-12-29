import { useState } from "react";
import { sendContactMessage } from "../services/api";
import { SOCIAL_LINKS } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    text: "",
    isError: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, text: "", isError: false });
    try {
      const res = await sendContactMessage(form);
      setStatus({ loading: false, text: res.message, isError: false });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ loading: false, text: err.message, isError: true });
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-sub">
          Have a project or role in mind? Send a message below.
        </p>
        <div className="grid-2">
          <div className="card">
            <h3 style={{ marginBottom: "1rem" }}>Direct Contact</h3>
            <ul
              style={{
                listStyle: "none",
                display: "grid",
                gap: "0.85rem",
                color: "#4b5563",
              }}
            >
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <strong style={{ color: "#111827" }}>{link.label}:</strong>{" "}
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#10b981" }}
                  >
                    {link.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project inquiry"
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="btn-hire"
              disabled={status.loading}
            >
              {status.loading ? "Sending..." : "Send Message"}
            </button>
            {status.text && (
              <p
                style={{
                  marginTop: "0.75rem",
                  fontSize: "0.9rem",
                  color: status.isError ? "#dc2626" : "#059669",
                }}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
