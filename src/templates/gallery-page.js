import * as React from "react"
import { graphql } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Seo from "../components/seo"

const GalleryPage = ({ data, location, pageContext: { id } }) => {
  const gallery = data.galleriesJson.galleries[0]
  const date = new Date(gallery.timestamp)
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <Layout location={location} title={gallery.title}>
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{gallery.title}</h1>
          <div className="text-gray-600 mb-4">{formattedDate}</div>
          <p className="text-lg text-gray-700">{gallery.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.images && gallery.images.map((image, index) => {
            console.log('Gallery ID:', gallery.id)
            console.log('Image:', image)
            console.log('All Files:', data.allFile.nodes.map(n => n.relativePath))
            const imageData = data.allFile.nodes.find(
              node => node.relativePath === `${gallery.id}/${image.filename}`
            )
            console.log('Found Image Data:', imageData)
            return (
              <div 
                key={index}
                className="aspect-square rounded-lg overflow-hidden shadow-sm"
              >
                {imageData?.childImageSharp?.gatsbyImageData ? (
                  <GatsbyImage
                    image={imageData.childImageSharp.gatsbyImageData}
                    alt={image.caption}
                    className="w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <div className="text-gray-500">Image not available</div>
                  </div>
                )}
                {image.caption && (
                  <div className="p-3 bg-white">
                    <p className="text-sm text-gray-600">{image.caption}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

export default GalleryPage

export const Head = ({ data }) => {
  const gallery = data.galleriesJson.galleries[0]
  return <Seo title={gallery.title} />
}

export const pageQuery = graphql`
  query GalleryById($id: String!) {
    galleriesJson(galleries: {elemMatch: {id: {eq: $id}}}) {
      galleries {
        id
        title
        description
        timestamp
        category
        images {
          filename
          caption
          order
        }
      }
    }
    allFile(
      filter: {sourceInstanceName: {eq: "galleries"}, extension: {regex: "/(jpg|jpeg|png)/"}}
    ) {
      nodes {
        relativePath
        childImageSharp {
          gatsbyImageData(
            width: 800
            height: 800
            placeholder: BLURRED
            transformOptions: {fit: COVER}
          )
        }
      }
    }
  }
`
