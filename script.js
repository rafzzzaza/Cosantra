"use strict";

const navLinks = Array.from(
  document.querySelectorAll(".nav-menu a[href^='#']"),
);
const sections = Array.from(document.querySelectorAll(".page-section[id]"));

function setActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("is-active", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length > 0) {
        setActiveLink(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0, 0.15, 0.35, 0.6],
    },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
