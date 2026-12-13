/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/how-to/querying-data/use-static-query/
 */

import * as React from "react"
import { useStaticQuery, graphql, navigate } from "gatsby"
import { useI18next } from "gatsby-plugin-react-i18next"

import Header from "./header"
import "./layout.css"
import Footer from "./footer"

// Negotiate language once on entry. Later URLs, including Back/Forward, are explicit.
let checkedEntryLanguage = false

function entryLanguage(languages) {
  // Static hosts also serve the default 404.html for missing /zh/ URLs.
  if (/^\/zh(?:\/|$)/.test(window.location.pathname)) return "zh"

  const preferences = [...(navigator.languages || [navigator.language])]
  try {
    const saved = localStorage.getItem("gatsby-i18next-language")
    if (saved) preferences.unshift(saved)
  } catch {
    // Browser language still applies if local storage is unavailable.
  }
  return preferences
    .map(tag => tag.toLowerCase().split("-")[0])
    .find(tag => languages.includes(tag))
}

const Layout = ({ children }) => {
  const { language, languages, originalPath, routed } = useI18next()

  React.useEffect(() => {
    document.documentElement.lang = language
    if (!checkedEntryLanguage) {
      checkedEntryLanguage = true
      const preferred = routed ? language : entryLanguage(languages)
      if (preferred && preferred !== language) {
        const { search, hash } = window.location
        navigate(`/${preferred}${originalPath}${search}${hash}`, { replace: true })
        return
      }
    }

    // Warm only the final language, including when the mobile menu is closed.
    const connection = navigator.connection
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return
    const resume = document.querySelector("nav a[data-resume-link]")
    if (resume && resume.pathname !== window.location.pathname) {
      void window.___loader?.loadPage(resume.pathname)
    }
  }, [language, languages, originalPath, routed])

  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
      {/* Inline critical theme-snippet: run synchronously before render to avoid flash/jank */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function() {
  try {
    var stored = localStorage.getItem('color-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (stored === null && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    /* ignore */
  }
})();`
        }}
      />
      <Header siteTitle={data.site.siteMetadata?.title || "kidozh"} />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default Layout
