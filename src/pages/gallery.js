import * as React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import GalleryCard from "../components/gallery-card"

const GalleryPage = ({ data, location }) => {
  const galleries = data.galleriesJson.galleries || []

  return (
    <Layout location={location} title="Gallery">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Photo Gallery</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleries.length > 0 ? (
            galleries.map(gallery => (
              <GalleryCard key={gallery.id} gallery={gallery} />
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p className="text-gray-600">No galleries available yet.</p>
            </div>
          )}
        </div>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Share Your Photos</h2>
          <p className="text-gray-600">
            If you have photos from our services or community events that you'd like to share,
            please contact us. We'd love to add them to our gallery.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default GalleryPage

export const Head = () => <Seo title="Photo Gallery" />

export const pageQuery = graphql`
  query {
    galleriesJson {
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
  }
`
