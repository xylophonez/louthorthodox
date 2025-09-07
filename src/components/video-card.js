import * as React from "react"
import { Link } from "gatsby"
import { PlayIcon, CalendarIcon } from "@heroicons/react/24/outline"
import useImageDimensions from "../hooks/useImageDimensions"

const VideoCard = ({ video }) => {
  const date = new Date(video.timestamp)
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const thumbnailUrl = video.thumbnailFile?.publicURL
  const { isTall, isLoaded } = useImageDimensions(thumbnailUrl)
  
  // Use bg-top for tall images (mobile screenshots), bg-center for wide images
  const backgroundPosition = isTall ? 'bg-top' : 'bg-center'

  return (
    <div className="border rounded-lg overflow-hidden shadow-sm">
      {/* Video Thumbnail/Preview */}
      <div className="relative h-48 bg-gray-100">
        {thumbnailUrl ? (
          <div 
            className={`absolute inset-0 w-full h-full bg-cover ${backgroundPosition}`}
            style={{
              backgroundImage: `url(${thumbnailUrl})`
            }}
          />
        ) : (
          <video 
            className="absolute inset-0 w-full h-full object-cover"
            src={video.file.publicURL}
            preload="metadata"
            poster={video.file.publicURL + '#t=0.1'}
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors">
          <PlayIcon className="w-12 h-12 text-white" />
        </div>
      </div>
      
      {/* Video Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <CalendarIcon className="w-4 h-4 mr-2" />
          {formattedDate}
        </div>
        <p className="text-gray-600 text-sm mb-4">{video.description}</p>
        <div className="flex items-center justify-between">
          <span className="inline-block bg-gray-100 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
            {video.category}
          </span>
          <Link 
            to={`/videos/${video.id}`}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            Watch video →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default VideoCard
