import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React, Node.js,
        Express &amp; MySQL.
      </div>
    </footer>
  );
}
