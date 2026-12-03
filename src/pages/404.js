import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"

const NotFoundPage = () => {
  const { t } = useTranslation()
  return (
  <Layout>
    <section className="bg-gray-50 dark:bg-stone-800">
      <div className="px-6 py-16 sm:p-16 lg:p-36">
        <h1 className="text-4xl dark:text-white text-black">
          <span className="font-bold text-8xl dark:text-brand-300 text-brand-700">404</span>: {t('notFound.title')}
        </h1>
        <p className="text-2xl mt-8 font-light dark:text-slate-100 text-slate-600">{t('notFound.message')}</p>
        <hr className="h-1 my-8 w-32 mt-16 mb-16 border-2 bg-brand-400 dark:bg-brand-400" />
  <p className="text-2xl mt-4 font-light dark:text-slate-100 text-slate-600">{t('notFound.backHome')} <Link to="/" className="text-brand-600 dark:text-brand-300">{t('nav.home')}</Link>.</p>
      </div>
      
    </section>
    
  </Layout>
  )
}

export const Head = () => <Seo title="404: Not Found" />

export default NotFoundPage

export const query = graphql`
  query ($language: String!) {
    locales: allLocale(filter: {language: {eq: $language}}) {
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
