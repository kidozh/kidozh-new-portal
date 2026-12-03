exports.onRenderBody = ({ pathname, setHtmlAttributes }) => {
  setHtmlAttributes({ lang: /^\/zh(?:\/|$)/.test(pathname) ? "zh" : "en" })
}
