import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

const ImagePanel = () => {
  return (
    <div className="relative h-[400px] rounded-lg overflow-hidden">
      <StaticImage
        src="../images/interior.jpg"
        alt="Church interior"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        layout="fullWidth"
        formats={["auto", "webp", "avif"]}
      />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/90 to-transparent"></div>
      <div className="absolute bottom-6 right-6 flex gap-4">
        <Link 
          to="/services" 
          className="px-6 py-2 border-2 border-white text-white hover:bg-white/20 transition-colors rounded-md"
        >
          Service Times
        </Link>
        <Link 
          to="/contact" 
          className="px-6 py-2 border-2 border-white text-white hover:bg-white/20 transition-colors rounded-md"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  )
}

export default ImagePanel
