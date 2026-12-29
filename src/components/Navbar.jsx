import { Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const LINKS = ["Home", "About", "Skills", "Projects", "Services", "Contact"];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand">
          {PROFILE.brand}
        </a>
        <nav className="nav-links">
          {LINKS.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-hire">
          <Send size={15} /> Hire Me
        </a>
      </div>
    </header>
  );
}
