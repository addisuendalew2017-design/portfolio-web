import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (!PROFILE.roles?.length) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  const currentRole = PROFILE.roles?.[roleIndex] ?? "";

  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-media">
          <img
            src={PROFILE.avatar || "/images/profile.png"}
            alt={PROFILE.name}
            className="profile-img"
          />
        </div>

        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1>{PROFILE.name}</h1>

        <h2 className="hero-role">
          <span key={roleIndex} className="role-animate">
            {currentRole}
          </span>
        </h2>

        <p className="hero-bio">{PROFILE.bio}</p>
      </div>
    </section>
  );
}
