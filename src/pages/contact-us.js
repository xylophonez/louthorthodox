import * as React from "react"
import { graphql } from "gatsby"
import site from "../../content/copy/site.json"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageCopy from "../components/page-copy"

const ContentPage = ({ data, location }) => (
  <Layout location={location} title={data.markdownRemark.frontmatter.title}>
    <div className="max-w-4xl mx-auto py-12 px-4">
      <PageCopy page={data.markdownRemark} />
      <p className="my-6">
        <strong>{site.service.churchName}</strong>
        <br />
        {site.service.address}
      </p>
      <p className="mb-6">
        General enquiries:{" "}
        <a
          href={`mailto:${site.contact.email}`}
          className="text-blue-700 underline"
        >
          {site.contact.email}
        </a>
      </p>
      <iframe
        title="Church map"
        src={site.service.mapSrc}
        className="w-full h-[400px] mt-8 rounded-lg"
        loading="lazy"
      />
    </div>
  </Layout>
)

export default ContentPage
export const Head = ({ data }) => (
  <Seo title={data.markdownRemark.frontmatter.title} />
)
export const pageQuery = graphql`
  {
    markdownRemark(frontmatter: { key: { eq: "contact" } }) {
      html
      frontmatter {
        title
        subtitle
      }
    }
  }
`
