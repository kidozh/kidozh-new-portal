const React = require("react")

exports.onRenderBody = ({ pathname, pathPrefix, setHeadComponents, setHtmlAttributes }) => {
  const lang = /^\/zh(?:\/|$)/.test(pathname) ? "zh" : "en"
  setHtmlAttributes({ lang })
  if (process.env.NODE_ENV !== "production") return

  // Start the current page's required data before Gatsby's JavaScript takes over.
  const page = pathname.replace(/^\/|\/$/g, "") || "index"
  const dataRoot = `${pathPrefix || ""}/page-data`
  const dataHint = (rel, href) =>
    React.createElement("link", { key: href, rel, as: "fetch", crossOrigin: "anonymous", href })
  const hints = [
    dataHint("preload", `${dataRoot}/app-data.json`),
    dataHint("preload", `${dataRoot}/${page}/page-data.json`),
  ]
  const resume = lang === "zh" ? "zh/resume" : "resume"
  if (page !== resume) hints.push(dataHint("prefetch", `${dataRoot}/${resume}/page-data.json`))
  setHeadComponents(hints)
}
