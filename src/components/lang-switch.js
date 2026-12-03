import React from "react"
import { useLocation } from "@gatsbyjs/reach-router"
import { Link, useI18next } from "gatsby-plugin-react-i18next"

const LangSwitch = () => {
  const { languages, originalPath, language } = useI18next()
  const { search, hash } = useLocation()
  const to = originalPath + (search || "") + (hash || "")

  return (
    <div className="inline-flex items-center gap-1">
      {languages.map(lng => (
        <Link
          key={lng}
          to={to}
          language={lng}
          lang={lng}
          data-lang={lng}
          aria-label={lng === "zh" ? "中文" : "English"}
          aria-current={lng === language ? "true" : undefined}
          className={`inline-flex min-h-11 min-w-9 items-center justify-center rounded px-2 text-sm focus-visible:outline-2 focus-visible:outline-brand-700 dark:focus-visible:outline-brand-300
            ${lng === language ? "font-semibold bg-brand-50 text-brand-900 dark:bg-stone-800 dark:text-brand-200" : "text-stone-700 dark:text-stone-300 hover:bg-brand-50 dark:hover:bg-stone-800"}
            transition-colors duration-150`}
        >
          {lng === "zh" ? "中" : lng.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}

export default LangSwitch
