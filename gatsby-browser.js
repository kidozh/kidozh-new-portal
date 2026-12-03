import "./src/styles/global.css"

function prepareResume(loadPage) {
  const connection = navigator.connection
  if (connection?.saveData || connection?.effectiveType?.includes("2g")) return

  const link = document.querySelector("nav a[data-resume-link]")
  if (loadPage && link && link.pathname !== window.location.pathname) {
    // Gatsby reuses this request on click. The portrait loads when the CV renders.
    void loadPage(link.pathname)
  }
}

// Gatsby initializes the browser loader before hydration and before route hooks run.
export const onClientEntry = () => prepareResume(window.___loader?.loadPage)
export const onRouteUpdate = ({ loadPage }) => prepareResume(loadPage)
