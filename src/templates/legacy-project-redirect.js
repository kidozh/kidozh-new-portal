import * as React from "react"
import { graphql, withPrefix } from "gatsby"

export default function LegacyProjectRedirect({ pageContext: { destination } }) {
  return <p lang="zh"><a href={withPrefix(destination)}>前往中文项目页</a></p>
}

export const Head = ({ pageContext: { destination }, data }) => (
  <>
    <html lang="zh" />
    <title>前往中文项目页</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href={new URL(destination, data.site.siteMetadata.siteUrl).href} />
    <script>{`location.replace(${JSON.stringify(withPrefix(destination))} + location.search + location.hash)`}</script>
    <meta httpEquiv="refresh" content={`0;url=${withPrefix(destination)}`} />
  </>
)

export const query = graphql`
  query LegacyProjectRedirectQuery($language: String!) {
    site { siteMetadata { siteUrl } }
    locales: allLocale(filter: { language: { eq: $language } }) {
      edges { node { ns data language } }
    }
  }
`
