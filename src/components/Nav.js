import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", nameKey: "about", label: "About me" },
  { id: "portfolio", nameKey: "projects", label: "Projects" },
  { id: "skills", nameKey: "skills", label: "Skills" },
  { id: "resume", nameKey: "experience", label: "Experience" },
];

// Scroll to the section without leaving "#section" in the address bar.
function scrollToSection(event, id) {
  // Let the browser handle "open in new tab" clicks.
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  const element = document.getElementById(id);
  if (!element) return;
  event.preventDefault();
  element.scrollIntoView();
  if (window.location.hash) {
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
  }
}

function Nav({ sectionNames = {} }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    // A section is active while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="pill-nav" aria-label="Main">
      {SECTIONS.map(({ id, nameKey, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(event) => scrollToSection(event, id)}
          className={active === id ? "is-active" : undefined}
          aria-current={active === id ? "true" : undefined}
        >
          {sectionNames[nameKey] || label}
        </a>
      ))}
    </nav>
  );
}

export default Nav;
