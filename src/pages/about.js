import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"

const AboutPage = ({ location }) => {
  return (
    <Layout location={location} title="About">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">About Our Mission</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="mb-6">
            Saint Aidan & Saint Maria's Orthodox Christian Mission serves the Orthodox Christian community
            in Grimsby and the surrounding areas. Our mission is dedicated to preserving and sharing the
            ancient Christian faith as practiced in the Orthodox Church.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Saint Maria of Paris</h2>
          <img src="/images/maria_icon.jpg" alt="Saint Maria of Paris icon"/>
          <p className="mb-6">
            [about]
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Saint Aidan of Lindisfarme</h2>
          <img src="/images/aidan.jpg" alt="Saint Aidan of Lindisfarme icon"/>
          <p className="mb-6">
            [about]
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our History</h2>
          <p className="mb-6">
            [History content to be added]
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Community</h2>
          <p className="mb-6">
            [Community description to be added]
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">What We Believe</h2>
          <p className="mb-6">
            [Faith description to be added]
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default AboutPage

export const Head = () => <Seo title="About Our Mission" />
