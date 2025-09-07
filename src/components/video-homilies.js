import * as React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"
import useImageDimensions from "../hooks/useImageDimensions"

const VideoThumbnail = ({ video }) => {
  const thumbnailUrl = video.thumbnailFile?.publicURL
  const { isTall } = useImageDimensions(thumbnailUrl)
  
  // Use bg-top for tall images (mobile screenshots), bg-center for wide images
  const backgroundPosition = isTall ? 'bg-top' : 'bg-center'

  return (
    <div className="flex gap-4">
      <Link to={`/videos/${video.id}`} className="block w-24 h-16 flex-shrink-0">
        <div 
          className={`w-full h-full bg-cover rounded hover:opacity-90 transition-opacity ${backgroundPosition}`}
          style={{
            backgroundImage: thumbnailUrl 
              ? `url(${thumbnailUrl})`
              : `url(/images/church.jpg)`
          }}
        />
      </Link>
      <div>
        <Link 
          to={`/videos/${video.id}`}
          className="hover:text-blue-600 transition-colors font-semibold"
        >
          {video.title}
        </Link>
      </div>
    </div>
  )
}

const VideoHomilies = () => {
  const data = useStaticQuery(graphql`
    query {
      allVideosJson {
        nodes {
          videos {
            id
            title
            timestamp
            description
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
  `)

  const videos = data.allVideosJson.nodes[0].videos
  const recentVideos = [...videos]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 3)

  return (
    <div className="p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Videos</h2>
      <div className="space-y-4">
        {recentVideos.map((video) => (
          <VideoThumbnail key={video.id} video={video} />
        ))}
      </div>
      <Link 
        to="/videos" 
        className="text-blue-600 hover:text-blue-800 font-medium inline-block mt-4"
      >
        View all videos →
      </Link>
    </div>
  )
}

export default VideoHomilies
