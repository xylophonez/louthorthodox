import * as React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"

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
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Video homilies</h2>
      <div className="space-y-4">
        {recentVideos.map((video) => {
          const date = new Date(video.timestamp)
          const formattedDate = date.toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric'
          })

          return (
            <div key={video.id} className="flex gap-4">
              <Link to={`/videos/${video.id}`} className="block w-24 h-16">
                <div 
                  className="w-full h-full bg-cover bg-center rounded hover:opacity-90 transition-opacity"
                  style={{
                    backgroundImage: video.thumbnailFile 
                      ? `url(${video.thumbnailFile.publicURL})`
                      : `url(/images/church.jpg)`
                  }}
                />
              </Link>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold">{formattedDate}:</span>
                  <Link 
                    to={`/videos/${video.id}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {video.title}
                  </Link>
                </div>
                <p className="text-sm text-gray-600 mt-1">{video.description}</p>
              </div>
            </div>
          )
        })}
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
