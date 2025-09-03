import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import ImagePanel from "../components/image-panel"
import ServiceInfo from "../components/service-info"
import NewsletterBox from "../components/newsletter-box"
import VideoHomilies from "../components/video-homilies"

const IndexPage = ({ data, location }) => {
  return (
    <Layout location={location} title="Saint Theodore of Crowland Orthodox Christian Community">
      <div className="max-w-6xl mx-auto py-12 px-4 lg:px-2">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8">Welcome to Saint Theodore of Crowland Orthodox Christian Community</h1>
        <h2 className="text-lg md:text-xl text-gray-600 -mt-4 md:-mt-6 mb-8">Serving Grimsby, Cleethorpes and the surrounding villages</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2">
            <ImagePanel />
          </div>
          <div className="h-[400px]">
            <ServiceInfo />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <NewsletterBox />
          <VideoHomilies />
        </div>
      </div>
    </Layout>
  )
}

export default IndexPage

export const Head = () => <Seo title="Home" />
