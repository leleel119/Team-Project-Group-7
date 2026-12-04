const pageIds = ["p01", "p02", "p03"];
const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll("[data-nav]")];

function showPage() {
  const requestedId = window.location.hash.slice(1);
  const activeId = pageIds.includes(requestedId) ? requestedId : "p01";

  pages.forEach((page) => {
    page.hidden = page.id !== activeId;
  });

  navLinks.forEach((link) => {
    if (link.dataset.nav === activeId) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (!pageIds.includes(requestedId)) {
    history.replaceState(null, "", "#p01");
  }
}

window.addEventListener("hashchange", showPage);
showPage();
