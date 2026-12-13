/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)

// The i18n plugin prefixes its own 404 wildcard twice (/zh/zh/*).
// Keep the static page routable without shadowing valid /zh/ pages.
exports.onCreatePage = ({ page, actions }) => {
  if (page.path === "/zh/404/" && page.matchPath === "/zh/zh/*") {
    actions.deletePage(page)
    actions.createPage({ ...page, matchPath: undefined })
  }
}

exports.onCreateNode = ({ node, getNode, actions }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    const slug = createFilePath({ node, getNode, basePath: `pages` })

    createNodeField({
      node,
      name: `slug`,
      value: '/update'+slug,
    })
  }
}

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  // The i18n plugin also creates each historical /zh/project/*-zh/ alias.
  for (const slug of ["tpp", "manchester-unit"]) {
    createPage({
      path: `/project/${slug}-zh/`,
      component: require.resolve("./src/templates/legacy-project-redirect.js"),
      context: { destination: `/zh/project/${slug}/` },
    })
  }
  const result = await graphql(`
    query {
      allMarkdownRemark {
        edges {
          node {
            fields {
              slug
            }
          }
        }
      }
    }
  `)

  result.data.allMarkdownRemark.edges.forEach(({ node }) => {
    createPage({
      path: node.fields.slug,
      component: path.resolve(`./src/templates/update-post.js`),
      context: {
        // Data passed to context is available
        // in page queries as GraphQL variables.
        slug: node.fields.slug,
      },
    })
  })
}
