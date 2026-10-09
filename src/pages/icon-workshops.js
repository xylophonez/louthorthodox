import * as React from "react"
import { graphql } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PageCopy from "../components/page-copy"
import site from "../../content/copy/site.json"

const captions = site.workshopCaptions

const IconWorkshopsPage = ({ data, location }) => {
  const images = (data?.allFile?.nodes || []).map(node => ({
    id: node.id,
    filename: node.base,
    cardImage: node.childImageSharp?.cardImage,
    modalImage: node.childImageSharp?.modalImage,
    caption: captions[node.base],
  }))
  const [activeImage, setActiveImage] = React.useState(null)

  const handleOverlayClick = event => {
    if (event.target === event.currentTarget) {
      setActiveImage(null)
    }
  }

  return (
    <Layout location={location} title="Icon workshops">
      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="max-w-3xl">
          <PageCopy page={data.markdownRemark} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map(image => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveImage(image)}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden text-left hover:shadow-md transition-shadow"
              aria-label="Open icon workshop photo"
            >
              <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center">
                {image.cardImage ? (
                  <GatsbyImage
                    image={image.cardImage}
                    alt={image.caption || "Icon workshop photo"}
                    className="w-full h-full"
                    objectFit="contain"
                  />
                ) : null}
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeImage ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={handleOverlayClick}
        >
          <div className="bg-white rounded-xl max-w-4xl w-full overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h2 className="text-lg font-semibold">Icon workshops</h2>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>
            <div className="p-4">
              {activeImage.modalImage ? (
                <GatsbyImage
                  image={activeImage.modalImage}
                  alt={activeImage.caption || "Icon workshop photo"}
                  className="w-full h-auto rounded-lg"
                />
              ) : null}
              {activeImage.caption ? (
                <p className="mt-3 text-gray-700">{activeImage.caption}</p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </Layout>
  )
}

export default IconWorkshopsPage

export const Head = () => <Seo title="Icon workshops" />

export const pageQuery = graphql`
  query IconWorkshopsImages {
    markdownRemark(frontmatter: { key: { eq: "icon-workshops" } }) {
      html
      frontmatter {
        title
        subtitle
      }
    }
    allFile(
      filter: {
        sourceInstanceName: { eq: "images" }
        relativeDirectory: { eq: "iconpainting" }
        extension: { regex: "/(jpg|jpeg|png)/" }
      }
      sort: { name: ASC }
    ) {
      nodes {
        id
        base
        childImageSharp {
          cardImage: gatsbyImageData(
            width: 720
            aspectRatio: 1.3333
            placeholder: BLURRED
            transformOptions: { fit: CONTAIN }
          )
          modalImage: gatsbyImageData(
            width: 1400
            placeholder: BLURRED
            layout: CONSTRAINED
          )
        }
      }
    }
  }
`
