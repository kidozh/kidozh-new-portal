import * as React from "react"
import { graphql } from "gatsby"
import { Link, useTranslation } from "gatsby-plugin-react-i18next"
import Layout from "../components/layout"
import Seo from "../components/seo"
import "../styles/update-post.css"

const UpdatePostPage = ({ data }) => {
  const { html, frontmatter } = data.markdownRemark
  const { t } = useTranslation()

  return (
    <Layout>
      <div className="bg-gray-100 sm:bg-fine-wave-bg-light sm:p-6 lg:py-12 dark:bg-slate-950 dark:sm:bg-fine-wave-bg-dark">
        <article className="mx-auto max-w-3xl bg-white px-5 py-8 font-interface sm:rounded-2xl sm:px-10 sm:py-12 sm:shadow-sm lg:px-14 dark:bg-slate-900">
          <header className="border-b border-slate-200 pb-6 dark:border-slate-700">
            <time dateTime={frontmatter.date} className="text-sm font-medium tabular-nums text-slate-600 dark:text-slate-400">
              {frontmatter.date}
            </time>
            <h1 className="mt-3 wrap-anywhere text-balance text-3xl leading-[1.14] font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {frontmatter.title}
            </h1>
          </header>
          <div
            className="update-prose prose prose-slate mt-6 max-w-none sm:prose-lg dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: html }}
          />
          <footer className="mt-10 border-t border-slate-200 pt-5 dark:border-slate-700">
            <Link to="/update/" className="inline-flex min-h-11 items-center font-medium text-brand-800 underline-offset-4 hover:underline dark:text-brand-300">
              {t('updatePost.backToUpdates')}
            </Link>
          </footer>
        </article>
      </div>
    </Layout>
  )
}

export const query = graphql`
    query BlogQuery($slug: String!, $language: String!) {
        markdownRemark(fields: { slug: { eq: $slug } }) {
            html
            frontmatter {
                title
                date(formatString: "YYYY-MM-DD")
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
export const Head = ({data}) => <Seo title={data.markdownRemark.frontmatter.title} />

export default UpdatePostPage
