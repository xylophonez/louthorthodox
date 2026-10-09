import * as React from "react"
import site from "../../content/copy/site.json"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { CalendarIcon } from "@heroicons/react/24/outline"
import useImageDimensions from "../hooks/useImageDimensions"

const VideoThumbnailCard = ({ video, formattedDate }) => {
  const thumbnailUrl = video.thumbnailFile?.publicURL
  const { isTall, isLoaded } = useImageDimensions(thumbnailUrl)

  // Use bg-top for tall images (mobile screenshots), bg-center for wide images
  const backgroundPosition = isTall ? "bg-top" : "bg-center"

  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden border shadow-sm">
      {/* Video Preview */}
      <Link to={`/videos/${video.id}`} className="relative block">
        <div className="aspect-w-16 aspect-h-9">
          <div
            className={`w-full h-full bg-cover bg-gray-100 ${backgroundPosition}`}
            style={{
              backgroundImage: thumbnailUrl ? `url(${thumbnailUrl})` : "none",
            }}
          >
            {!thumbnailUrl && (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-gray-500 text-sm mb-1">
                    {video.category}
                  </div>
                  <div className="text-gray-700 font-medium px-4 line-clamp-2">
                    {video.title}
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
        </div>
      </Link>

      {/* Video Info */}
      <div className="p-6">
        <Link
          to={`/videos/${video.id}`}
          className="inline-block hover:text-blue-600"
        >
          <h2 className="text-2xl font-semibold mb-3">{video.title}</h2>
        </Link>

        <div className="flex items-center text-gray-600 mb-4">
          <CalendarIcon className="w-5 h-5 mr-2" />
          {formattedDate}
        </div>

        <p className="text-gray-600 mb-4">{video.description}</p>

        <div className="flex items-center justify-between">
          <span className="inline-block bg-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
            {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
          </span>
          <Link
            to={`/videos/${video.id}`}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Watch video →
          </Link>
        </div>
      </div>
    </div>
  )
}

const VideosPage = ({ data, location }) => {
  const videos = data.allVideosJson.nodes[0].videos
  const [selectedCategory, setSelectedCategory] = React.useState("all")

  // Get unique categories
  const categories = ["all", ...new Set(videos.map(video => video.category))]

  // Filter videos by category
  const filteredVideos =
    selectedCategory === "all"
      ? videos
      : videos.filter(video => video.category === selectedCategory)

  return (
    <Layout location={location} title="Videos">
      <div className="max-w-6xl mx-auto py-12 px-4 lg:px-2">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">{site.videosHeading}</h1>

          {/* Category Filter */}
          <div className="flex gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                  ${
                    selectedCategory === category
                      ? "bg-[#5D001E] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Videos Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {filteredVideos.map(video => {
            const date = new Date(video.timestamp)
            const formattedDate = date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })

            return (
              <VideoThumbnailCard
                key={video.id}
                video={video}
                formattedDate={formattedDate}
              />
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

export default VideosPage

export const Head = () => <Seo title="Videos" />

export const pageQuery = graphql`
  query {
    allVideosJson {
      nodes {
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
          thumbnailFile {
            publicURL
          }
        }
      }
    }
  }
`
