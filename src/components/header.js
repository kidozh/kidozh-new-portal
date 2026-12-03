import * as React from "react"
import { Link, useI18next, useTranslation } from "gatsby-plugin-react-i18next"
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi"
import LangSwitch from "./lang-switch"

const navLinks = [
  { to: "/", label: "nav.home" },
  { to: "/resume/", label: "nav.cv" },
  { to: "/project/", label: "nav.projects" },
  { to: "/update/", label: "nav.updates" },
  { to: "/contact/", label: "nav.contact" },
]

const controlClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-stone-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700 dark:text-stone-200 dark:hover:bg-stone-800 dark:focus-visible:outline-brand-300"

const Header = ({ siteTitle }) => {
  const { t } = useTranslation()
  const { originalPath, language } = useI18next()
  const path = (originalPath || "/").replace(/\/?$/, "/")
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuButton = React.useRef(null)

  React.useEffect(() => {
    setMenuOpen(false)
  }, [originalPath, language])

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("color-theme", dark ? "dark" : "light")
    } catch {
      // The theme also works when storage is unavailable.
    }
  }

  return (
    <header>
      <nav className="bg-white font-interface dark:bg-stone-950"
        onKeyDown={event => {
          if (menuOpen && event.key === "Escape") {
            setMenuOpen(false)
            menuButton.current.focus()
          }
        }}
      >
        <div className="mx-auto flex max-w-(--breakpoint-xl) flex-wrap items-center justify-between gap-y-2 px-4 py-2 md:py-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-2xl font-semibold text-gray-900 dark:text-white">
            {siteTitle}
          </Link>

          <div className="flex items-center gap-1 md:order-2">
            <button type="button" id="theme-toggle" className={controlClass} onClick={toggleTheme} aria-label={t("nav.toggleTheme")}>
              <FiSun className="size-5 dark:hidden" aria-hidden="true" />
              <FiMoon className="hidden size-5 dark:block" aria-hidden="true" />
            </button>
            <LangSwitch />
            <button
              ref={menuButton}
              type="button"
              className={`${controlClass} md:hidden`}
              aria-controls="navbar-default"
              aria-expanded={menuOpen}
              aria-label={t(menuOpen ? "nav.closeMenu" : "nav.openMenu")}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <FiX size={24} aria-hidden="true" /> : <FiMenu size={24} aria-hidden="true" />}
            </button>
          </div>

          <div id="navbar-default" className={`${menuOpen ? "block" : "hidden"} w-full md:order-1 md:block md:w-auto`}>
            <ul className="flex flex-col gap-1 rounded-xl bg-stone-50 p-2 md:flex-row md:gap-4 md:bg-transparent md:p-0 dark:bg-stone-900 md:dark:bg-transparent">
              {navLinks.map(({ to, label }) => {
                const active = to === "/" ? path === to : path.startsWith(to)
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      data-resume-link={to === "/resume/" ? "" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-lg px-3 py-2.5 font-medium focus-visible:outline-2 focus-visible:outline-brand-700 md:px-2 dark:focus-visible:outline-brand-300 ${active
                        ? "bg-brand-100 text-brand-900 md:bg-transparent md:text-brand-700 md:underline md:decoration-brand-500 md:decoration-2 md:underline-offset-8 dark:bg-brand-950 dark:text-brand-300 md:dark:bg-transparent"
                        : "text-stone-800 hover:bg-brand-50 dark:text-stone-200 dark:hover:bg-stone-800"}`}
                    >
                      {t(label)}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
