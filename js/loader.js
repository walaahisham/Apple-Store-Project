
// Hide the page loader when the DOM is ready.
function hidePageLoader() {
  const loader = document.getElementById("pageLoader");

  if (!loader) return;

  loader.classList.add("hidden");

  setTimeout(() => {
    loader.remove();
  }, 500);
}

// Handle pages that are still loading or already ready.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hidePageLoader);
} else {
  hidePageLoader();
}

// Fallback: prevent the loader from staying visible too long.
setTimeout(hidePageLoader, 5000);
