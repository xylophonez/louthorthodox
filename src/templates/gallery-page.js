import * as React from "react"
import { graphql } from "gatsby"
import { GatsbyImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { useState, useEffect, useCallback } from "react"

const GalleryPage = ({ data, location, pageContext: { id } }) => {
  const gallery = data.galleriesJson.galleries[0]
  const date = new Date(gallery.timestamp)
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = (gallery.images || []).sort((a, b) => a.order - b.order)
  const imageDatas = images.map(image => data.allFile.nodes.find(
    node => node.relativePath === `${gallery.id}/${image.filename}`
  ))

  const openModal = useCallback((index) => {
    setCurrentImageIndex(index)
    setIsModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsModalOpen(false)
  }, [])

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
  }, [images.length])

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    if (!isModalOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal()
      else if (e.key === 'ArrowRight') nextImage()
      else if (e.key === 'ArrowLeft') prevImage()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden' // prevent background scroll
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isModalOpen, closeModal, nextImage, prevImage])

  return (
    <Layout location={location} title={gallery.title}>
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{gallery.title}</h1>
          <div className="text-gray-600 mb-4">{formattedDate}</div>
          <p className="text-lg text-gray-700">{gallery.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden shadow-sm cursor-pointer focus:outline-2 focus:outline-blue-500 focus:outline-offset-2"
              role="button"
              tabIndex={0}
              onClick={() => openModal(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openModal(index)
                }
              }}
            >
              {imageDatas[index]?.childImageSharp?.gatsbyImageData ? (
                <GatsbyImage
                  image={imageDatas[index].childImageSharp.gatsbyImageData}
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
          ))}
        </div>

        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4"
            role="presentation"
            tabIndex={-1}
            onClick={closeModal}
          >
            <div
              className="relative max-w-4xl w-full max-h-full"
              role="dialog"
              aria-modal="true"
              tabIndex={-1}
            >
              <button
                className="absolute top-2 right-2 text-white text-3xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center z-10 hover:bg-opacity-75"
                onClick={closeModal}
              >
                &times;
              </button>
              <div onClick={(e) => e.stopPropagation()}>
                {imageDatas[currentImageIndex]?.childImageSharp?.modalImageData ? (
                  <GatsbyImage
                    image={imageDatas[currentImageIndex].childImageSharp.modalImageData}
                    alt={images[currentImageIndex].caption || ''}
                    className="w-full h-auto max-h-full object-contain"
                  />
                ) : (
                  <div className="bg-gray-100 p-16 text-center text-gray-500">Image not available</div>
                )}
                {images[currentImageIndex].caption && (
                  <div className="mt-4 text-center text-white">
                    <p className="text-lg">{images[currentImageIndex].caption}</p>
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <>
                  <button
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center z-10 hover:bg-opacity-75"
                    onClick={prevImage}
                  >
                    &#10094;
                  </button>
                  <button
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center z-10 hover:bg-opacity-75"
                    onClick={nextImage}
                  >
                    &#10095;
                  </button>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black bg-opacity-50 px-3 py-1 rounded">
                    {currentImageIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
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
            width: 400
            height: 400
            placeholder: BLURRED
            transformOptions: {fit: COVER}
          )
          modalImageData: gatsbyImageData(
            width: 1200
            height: 1200
            placeholder: BLURRED
            transformOptions: {fit: INSIDE}
          )
        }
      }
    }
  }
`
