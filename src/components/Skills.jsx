import { SKILLS } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-sub">
          Tools and technologies I use to ship production web applications.
        </p>
        <div className="grid-2">
          {SKILLS.map((group) => (
            <div key={group.group} className="card">
              <h3 style={{ marginBottom: "0.75rem" }}>{group.group}</h3>
              <div className="tags" style={{ marginBottom: 0 }}>
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
