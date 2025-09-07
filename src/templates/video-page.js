import * as React from "react"
import { Link, graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { CalendarIcon } from "@heroicons/react/24/outline"

const VideoPage = ({ data, location, pageContext: { id } }) => {
  const video = data.videosJson.videos.find(v => v.id === id)
  const date = new Date(video.timestamp)
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <Layout location={location}>
      <div className="max-w-6xl mx-auto py-12 px-4 lg:px-2">
        <div className="mb-8">
          <Link 
            to="/videos"
            className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
          >
            ← Back to videos
          </Link>
          <h1 className="text-4xl font-bold mb-4">{video.title}</h1>
          <div className="flex items-center text-gray-600 mb-6">
            <CalendarIcon className="w-5 h-5 mr-2" />
            {formattedDate}
          </div>
        </div>

        {/* Video Player */}
        <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden mb-8">
          <video
            controls
            className="w-full h-full"
            src={video.file.publicURL}
          >
            <track
              kind="captions"
              label="English"
              srcLang="en"
              src=""
            />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video Description */}
        <div className="prose max-w-none">
          <p>{video.description}</p>
        </div>

        {/* Category Tag */}
        <div className="mt-8">
          <span className="inline-block bg-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
            {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
          </span>
        </div>
      </div>
    </Layout>
  )
}

export default VideoPage

export const Head = ({ data, pageContext: { id } }) => {
  const video = data.videosJson.videos.find(v => v.id === id)
  return <Seo title={video.title} />
}

export const pageQuery = graphql`
  query VideoPageQuery($id: String!) {
    videosJson(videos: {elemMatch: {id: {eq: $id}}}) {
      videos {
        id
        title
        timestamp
        description
        category
          filename
        file {
          publicURL
        }
      }
    }
  }
`
