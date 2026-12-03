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
// Script import removed; theme toggle is React driven in Header

// Negotiate language once on entry. Later URLs, including Back/Forward, are explicit.
let checkedEntryLanguage = false

const Layout = ({ children }) => {
  const { language, languages, originalPath, routed } = useI18next()

  React.useEffect(() => {
    document.documentElement.lang = language
    if (checkedEntryLanguage) return
    checkedEntryLanguage = true
    if (routed) return

    const preferences = [...(navigator.languages || [navigator.language])]
    try {
      const saved = localStorage.getItem("gatsby-i18next-language")
      if (saved) preferences.unshift(saved)
    } catch {
      // Browser language still applies if local storage is unavailable.
    }
    const preferred = preferences
      .map(tag => tag.toLowerCase().split("-")[0])
      .find(tag => languages.includes(tag))
    if (preferred && preferred !== language) {
      const { search, hash } = window.location
      navigate(`/${preferred}${originalPath}${search}${hash}`, { replace: true })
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
  <Header siteTitle={data.site.siteMetadata?.title || `Title`} />
      
        <main>{children}</main>
        
        
      
      <Footer />
      
    </>
  )
}

export default Layout
