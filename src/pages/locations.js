import * as React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageCopy from "../components/page-copy"

const ContentPage = ({ data, location }) => (
  <Layout location={location} title={data.markdownRemark.frontmatter.title}>
    <div className="max-w-4xl mx-auto py-12 px-4">
      <PageCopy page={data.markdownRemark} />
    </div>
  </Layout>
)

export default ContentPage
export const Head = ({ data }) => (
  <Seo title={data.markdownRemark.frontmatter.title} />
)
export const pageQuery = graphql`
  {
    markdownRemark(frontmatter: { key: { eq: "locations" } }) {
      html
      frontmatter {
        title
        subtitle
      }
    }
  }
`
