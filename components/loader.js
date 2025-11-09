// Shared Loader Utility Functions
// Usage: Include this script after including loader.html

/**
 * Shows the page loader overlay
 * @param {string} loaderId - ID of the loader element (default: 'pageLoader')
 */
function showPageLoader(loaderId = "pageLoader") {
  const loader = document.getElementById(loaderId)
  if (loader) {
    loader.style.display = "flex"
  }
}

/**
 * Hides the page loader overlay
 * @param {string} loaderId - ID of the loader element (default: 'pageLoader')
 */
function hidePageLoader(loaderId = "pageLoader") {
  const loader = document.getElementById(loaderId)
  if (loader) {
    loader.style.display = "none"
  }
}

/**
 * Shows loader for a specified duration then hides it
 * @param {number} duration - Duration in milliseconds (default: 1500)
 * @param {string} loaderId - ID of the loader element (default: 'pageLoader')
 */
function showLoaderFor(duration = 1500, loaderId = "pageLoader") {
  showPageLoader(loaderId)
  setTimeout(() => {
    hidePageLoader(loaderId)
  }, duration)
}

/**
 * Auto-hide loader when page finishes loading
 * @param {string} loaderId - ID of the loader element (default: 'pageLoader')
 */
function autoHideLoaderOnLoad(loaderId = "pageLoader") {
  window.addEventListener("load", () => {
    hidePageLoader(loaderId)
  })
}
