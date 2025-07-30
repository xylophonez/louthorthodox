import * as React from "react"
import { Link, graphql, useStaticQuery } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"

const GalleryCard = ({ gallery }) => {
  const data = useStaticQuery(graphql`
    query {
      allFile(
        filter: {sourceInstanceName: {eq: "galleries"}, extension: {regex: "/(jpg|jpeg|png)/"}}
      ) {
        nodes {
          relativePath
          childImageSharp {
            gatsbyImageData(
              width: 400
              height: 400
              placeholder: BLURRED
              transformOptions: {fit: COVER}
            )
          }
        }
      }
    }
  `)
  const date = new Date(gallery.timestamp)
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const previewImage = gallery.images && gallery.images[0]
  console.log('Gallery ID:', gallery.id)
  console.log('Preview Image:', previewImage)
  console.log('All Files:', data.allFile.nodes.map(n => n.relativePath))
  const imageData = data.allFile.nodes.find(
    node => node.relativePath === `${gallery.id}/${previewImage?.filename}`
  )
  console.log('Found Image Data:', imageData)
  const hasPreviewImage = imageData?.childImageSharp?.gatsbyImageData

  return (
    <Link 
      to={`/galleries/${gallery.id}`}
      className="block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="aspect-square relative">
        {hasPreviewImage ? (
          <GatsbyImage
            image={imageData.childImageSharp.gatsbyImageData}
            alt={previewImage.caption}
            className="w-full h-full"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-gray-500">No preview available</div>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{gallery.title}</h3>
        <p className="text-gray-600 text-sm mb-2">{formattedDate}</p>
        <p className="text-gray-700 line-clamp-2">{gallery.description}</p>
      </div>
    </Link>
  )
}

export default GalleryCard
