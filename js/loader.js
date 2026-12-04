window.addEventListener("load", () => {
  // Get the page loader element
  const loader = document.getElementById("pageLoader");

  if (loader) {
    // Hide the loader
    loader.classList.add("hidden");

    // Remove the loader from the DOM after the transition
    setTimeout(() => {
      loader.remove();
    }, 500);
  }
});