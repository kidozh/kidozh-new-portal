import * as React from "react"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"
import Layout from "../components/layout"
import Seo from "../components/seo"
import * as styles from "../styles/home.module.css"

const profiles = [
  { key: "github", color: "bg-gray-900 hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-900" },
  { key: "researchgate", color: "bg-green-700 hover:bg-green-800" },
  { key: "googleScholar", color: "bg-blue-700 hover:bg-blue-800" },
]

const IndexPage = ({ data }) => {
  const { t } = useTranslation()
  const { posts } = data.update

  return (
    <Layout>
      <section className={`${styles.hero} bg-gray-50 before:bg-fine-wave-bg-light dark:bg-slate-600 dark:before:bg-fine-wave-bg-dark`}>
        <div className="mx-auto max-w-(--breakpoint-xl) px-5 py-14 sm:px-6 sm:py-20 lg:px-16 lg:py-32">
          <h1 className="text-5xl font-bold text-gray-800 sm:text-6xl dark:text-white">
            {t('index.hi')}<span className="text-orange-600 dark:text-orange-500">{t('index.full_stop_mark')}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-gray-600 sm:text-2xl dark:text-gray-200">
            {t('index.description')}<span className="text-orange-600 dark:text-orange-500">{t('index.full_stop_mark')}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 break-words min-[32rem]:flex-row min-[32rem]:flex-wrap">
            {profiles.map(({ key, color }) => (
              <a
                key={key}
                href={t(`index.${key}_link`)}
                className={`inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-5 py-2.5 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${color}`}
              >
                {t(`index.${key}`)}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gray-100 dark:bg-gray-900">
        <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">📢 {t('index.latest')} <span className="rounded-sm bg-brand-600 px-1 text-white">{t('index.update')}</span></h1>
            {
            posts.map((post, index) => (
              <p key={post.excerpt} className="text-light p-4 text-gray-800 dark:text-gray-200 break-normal mt-4 font-normal hover:scale-101 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg
               hover:shadow-lg hover:shadow-gray-300 dark:hover:shadow-gray-700
              transition-all duration-500 ease-in-out">
                {index === 0 && <span className="mr-2 inline-block rounded-lg bg-brand-600 px-3 py-1 text-sm font-semibold text-white">{t('index.newest')}</span>}
                <span className="mr-3 font-medium tabular-nums text-gray-600 dark:text-gray-300">{post.frontmatter.date}</span>
                <Link to={post.fields.slug}
                 className="text-gray-700 dark:text-gray-300 font-bold
                  transition-all duration-300 ease-in-out
                  hover:text-gray-600 hover:underline-offset-4
                  dark:hover:text-gray-300 dark:hover:underline-offset-4">{post.frontmatter.excerpt}</Link>
              </p>
              ))
            }
          
          
        </div>
      </section>
  
    </Layout>
  )
}

export const pageQuery = graphql`
  query MyQuery($language: String!) {
    update:allMarkdownRemark(sort: {frontmatter: {date: DESC}}, limit: 3) {
      posts:nodes {
        excerpt
        frontmatter {
          author
          date(formatString: "YYYY-MM-DD")
          excerpt
          title
        }
        html
        fields {
          slug
        }
      }
    }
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


/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */



export const Head = () => <Seo title="Home" />

export default IndexPage
