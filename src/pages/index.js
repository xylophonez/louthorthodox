import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import ImagePanel from "../components/image-panel"
import ServiceInfo from "../components/ServiceInfo"
import NewsletterBox from "../components/newsletter-box"
import Events from "../components/events"
import site from "../../content/copy/site.json"

const IndexPage = ({ data, location }) => {
  return (
    <Layout
      location={location}
      title="St. Aethelheard's Orthodox Christian church, Louth"
    >
      <div className="max-w-6xl mx-auto py-12 px-4 lg:px-2">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8">
          {site.home.title}
        </h1>
        <h2 className="text-lg md:text-xl text-gray-600 -mt-4 md:-mt-6 mb-8">
          {site.home.subtitle}
        </h2>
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
          <Events />
        </div>
      </div>
    </Layout>
  )
}

export default IndexPage

export const Head = () => <Seo title="Home" />
