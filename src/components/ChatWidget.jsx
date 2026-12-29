import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="chat-box">
          <div
            style={{
              background: "#10b981",
              color: "#fff",
              padding: "0.9rem 1.1rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: 700,
            }}
          >
            <span>Addisu.E Assistant</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
          </div>
          <div
            style={{
              padding: "1rem",
              fontSize: "0.9rem",
              color: "#4b5563",
              lineHeight: 1.5,
            }}
          >
            <p style={{ marginBottom: "0.75rem" }}>
              Hi! Looking to collaborate on a React, Node.js, or AI-powered web
              project?
            </p>
            <a
              href="#contact"
              className="btn-hire"
              onClick={() => setOpen(false)}
            >
              Go to Contact Form
            </a>
          </div>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen((v) => !v)}>
        <MessageCircle size={18} /> Chat
      </button>
    </>
  );
}
