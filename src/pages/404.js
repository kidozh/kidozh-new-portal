import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"

const NotFoundPage = () => {
  const { t } = useTranslation()
  return (
    <Layout>
      <section className="bg-gray-50 px-6 py-20 text-center dark:bg-stone-800 sm:py-28">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl">
          <span className="text-brand-700 dark:text-brand-300 mb-5 block text-8xl font-bold">
            404
          </span>
          {t("notFound.title")}
        </h1>
        <p className="text-balance mt-4 text-lg text-slate-600 dark:text-slate-300">
          {t("notFound.message")}
        </p>
        <Link
          to="/"
          className="bg-brand-700 hover:bg-brand-800 mt-8 inline-block rounded-full px-6 py-3 font-medium text-white"
        >
          {t("notFound.backHome")}
        </Link>
      </section>
    </Layout>
  )
}

export const Head = ({ pageContext }) => (
  <Seo
    title={
      pageContext.language === "zh"
        ? "404 · 页面未找到"
        : "404 · Page not found"
    }
  />
)

export default NotFoundPage

export const query = graphql`
  query ($language: String!) {
    locales: allLocale(filter: { language: { eq: $language } }) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`
