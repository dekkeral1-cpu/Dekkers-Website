function updateClock() {
  const clockElement = document.getElementById("live-clock");
  if (!clockElement) return;

  const now = new Date();
  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  clockElement.textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);

// Smooth fade-out transition when clicking links to other pages
document.addEventListener("DOMContentLoaded", () => {
  const mainContent = document.querySelector(".w3-main");
  if (!mainContent) return;

  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    // Only animate links to local .html pages (skip #section jumps and external links)
    if (href && href.endsWith(".html") && !href.startsWith("http")) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        mainContent.classList.add("page-fade-out");
        setTimeout(() => {
          window.location.href = href;
        }, 250);
      });
    }
  });
});

// Ensures the page isn't stuck faded out if the user clicks the browser Back button
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    const mainContent = document.querySelector(".w3-main");
    if (mainContent) mainContent.classList.remove("page-fade-out");
  }
});