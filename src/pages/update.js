import * as React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { Link, useTranslation } from 'gatsby-plugin-react-i18next'


const BlogCard = ({ title, author, date, excerpt, link }) => (
  <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden
      dark:hover:bg-linear-to-r dark:hover:from-stone-800 dark:hover:to-brand-950
      hover:bg-linear-to-r hover:from-brand-50 hover:to-brand-100
      motion-safe:hover:scale-105 m-4
      group motion-safe:transition-transform motion-safe:duration-500 ease-in-out">
        <Link to={link}>
          <div className="px-8 py-12">
            <h2 className="wrap-anywhere text-balance text-2xl leading-tight font-semibold tracking-tight text-gray-800 dark:text-white">{title}</h2>
            <hr className="h-1 my-8 w-32 group-hover:w-full mt-2 mb-4 bg-brand-500 border-brand-500 group-hover:transition-all ease-in-out duration-800
            border-2 dark:bg-brand-500 dark:border-brand-500
             dark:group-hover:bg-brand-300 dark:group-hover:border-brand-300
              group-hover:bg-brand-700 group-hover:border-brand-700" />
            <p className="mt-4 leading-relaxed text-gray-700
            dark:text-gray-200 border-b-brand-700">{excerpt}</p>

            <p className="mt-8 text-sm tabular-nums
            text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-200">{date}</p>
          </div>
        </Link>
      
  </div>
);

const UpdatePage = ({ data }) => {
  const {posts} = data.blog
  const { t } = useTranslation()

    return (
        <Layout>
            <section className="bg-gray-50 font-interface dark:bg-stone-800">
                <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16">
                    <h1 className="text-center text-5xl leading-tight font-semibold tracking-tight text-gray-800 sm:text-6xl dark:text-white">{t('update.title')}</h1>
                </div>
            </section>

            <section className="bg-gray-50 font-interface dark:bg-stone-800">
                <div className="w-full mx-auto max-w-(--breakpoint-xl) px-6 py-16 grid grid-cols-1 md:grid-cols-2">
                    {posts.map(post => (
                        <BlogCard
                          key={post.id}
                          title={post.frontmatter.title} 
                          author={post.frontmatter.author}
                          date={post.frontmatter.date}
                          excerpt={post.frontmatter.excerpt}
                          link={post.fields.slug} />
                        // <article key={post.id}>
                        //     <h2>{post.frontmatter.title}</h2>
                        //     <small>{post.frontmatter.author}, {post.frontmatter.date}</small>
                        //     <p>{post.excerpt}</p>
                        // </article>
                    ))}
                </div>
            </section>

        </Layout>
    )

}

export const pageQuery = graphql`
  query MyQuery($language: String!) {
    blog: allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
      posts: nodes {
        frontmatter {
          date(formatString: "YYYY-MM-DD")
          title
          author
          excerpt
        }
        excerpt
        id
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
export const Head = () => <Seo title="Updates" />

export default UpdatePage
