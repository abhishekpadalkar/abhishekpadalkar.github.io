const links = document.querySelectorAll("nav a");
const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            const id = "#" + entry.target.id;
            links.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));
