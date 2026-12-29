import { SERVICES } from "../data/portfolioData";

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <h2 className="section-title">Services</h2>
        <p className="section-sub">
          How I can help bring your next web product to life.
        </p>
        <div className="grid-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="card">
              <h3 style={{ marginBottom: "0.6rem" }}>{service.title}</h3>
              <p style={{ color: "#4b5563", lineHeight: 1.6 }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
