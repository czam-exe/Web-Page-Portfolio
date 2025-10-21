document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll(".snap-section");
  const navLinks = document.querySelectorAll(".nav-soft a");

  let current = "";

  window.addEventListener("scroll", () => {
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };
});

