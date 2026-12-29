export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-sub">
          Passionate about clean, scalable full-stack architecture and seamless
          user interfaces.
        </p>
        <div className="grid-2">
          <div className="card">
            <h3 style={{ marginBottom: "0.75rem" }}>Frontend Engineering</h3>
            <p style={{ color: "#4b5563", lineHeight: 1.65 }}>
              Building responsive, accessible single-page applications with
              React, JavaScript (ES6+), HTML5, and CSS3—focused on fast
              performance and intuitive user experiences.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: "0.75rem" }}>
              Layered Backend Architecture
            </h3>
            <p style={{ color: "#4b5563", lineHeight: 1.65 }}>
              Designing maintainable Node.js and Express APIs structured across{" "}
              <strong>routes → validations → controllers → services</strong>{" "}
              with MySQL and AI/RAG workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
