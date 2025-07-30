import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"

const ServicesPage = ({ location }) => {
  return (
    <Layout location={location} title="Services">
      <div className="max-w-4xl mx-auto py-12">
        <h1 className="text-4xl font-bold mb-8">Service Times</h1>
        
        <div className="space-y-8">
          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Sunday Divine Liturgy</h2>
            <p className="mb-2">Time: 10:00 AM</p>
            <p className="text-gray-600">
              The Divine Liturgy is the primary worship service of the Orthodox Church.
              Join us as we celebrate this ancient and beautiful service together.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Saturday Vespers</h2>
            <p className="mb-2">Time: 6:00 PM</p>
            <p className="text-gray-600">
              Vespers is an evening prayer service that marks the beginning of the
              liturgical day and prepares us for Sunday worship.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Special Services</h2>
            <p className="text-gray-600">
              Additional services are held during Great Lent, Holy Week, and major
              feast days. Please check our blog or bulletin for the complete schedule
              of special services.
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Attending Services</h2>
          <p className="text-gray-700 mb-4">
            All are welcome to attend our services. If you're new to Orthodox worship,
            feel free to simply observe and participate as you're comfortable.
          </p>
          <p className="text-gray-700">
            For questions about our services or Orthodox worship in general,
            please don't hesitate to contact us.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default ServicesPage

export const Head = () => <Seo title="Service Times" />
