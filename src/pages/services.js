import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import serviceExceptions from "../data/service-exceptions.json"
import ServicesCalendar from "../components/services-calendar"

const ServicesPage = ({ location }) => {
  // Get upcoming exceptions within the next month
  const getUpcomingExceptions = () => {
    const today = new Date()
    const oneMonthFromNow = new Date(today)
    oneMonthFromNow.setMonth(today.getMonth() + 1)
    
    return serviceExceptions.exceptions
      .filter(ex => {
        const exDate = new Date(ex.date)
        return exDate >= today && exDate <= oneMonthFromNow
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const upcomingExceptions = getUpcomingExceptions()
  return (
    <Layout location={location} title="Services">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Service Times</h1>
        
        <ServicesCalendar />
        
        {upcomingExceptions.length > 0 && (
          <div className="p-6 border rounded-lg shadow-sm bg-yellow-50 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-800">Upcoming Schedule Changes</h2>
            <div className="space-y-4">
              {upcomingExceptions.map((ex, index) => (
                <div key={index} className="bg-white p-4 rounded border-l-4 border-yellow-500">
                  <h3 className="font-semibold text-lg mb-2">{ex.title}</h3>
                  <p className="text-gray-700 mb-1">
                    <strong>Date:</strong> {new Date(ex.date).toLocaleDateString('en-GB', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                  <p className="text-gray-700 mb-1"><strong>Time:</strong> {ex.time}</p>
                  <p className="text-gray-700 mb-1"><strong>Location:</strong> {ex.location}</p>
                  <p className="text-gray-700 mb-1"><strong>Address:</strong> {ex.address}</p>
                  {ex.description && (
                    <p className="text-gray-600 text-sm mt-2">{ex.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-8">
          <div className="p-6 border rounded-lg shadow-sm bg-blue-50">
            <h2 className="text-2xl font-semibold mb-4 text-blue-800">Saturday Divine Liturgy</h2>
            <p className="mb-4 text-blue-700 font-medium">
              We celebrate the Divine Liturgy every Saturday at 9:30am on a rotating schedule between our two church locations:
            </p>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                <h3 className="font-semibold text-lg mb-2">First Saturday of Each Month</h3>
                <p className="text-gray-700 mb-1"><strong>Location:</strong> Old Clee Church</p>
                <p className="text-gray-700 mb-1"><strong>Address:</strong> Church Lane, Old Clee, Cleethorpes, DN32 8NB</p>
                <p className="text-gray-600 text-sm">See our <a href="/locations" className="text-blue-600 hover:text-blue-800 underline">locations page</a> for parking information</p>
              </div>
              
              <div className="bg-white p-4 rounded border-l-4 border-green-500">
                <h3 className="font-semibold text-lg mb-2">All Other Saturdays</h3>
                <p className="text-gray-700 mb-1"><strong>Location:</strong> Christ Church</p>
                <p className="text-gray-700 mb-1"><strong>Address:</strong> Grimsby Cleethorpes Road, corner of Reynolds Street, DN35 7TR</p>
                <p className="text-gray-600 text-sm">See our <a href="/locations" className="text-blue-600 hover:text-blue-800 underline">locations page</a> for parking information</p>
              </div>
            </div>
            
            <p className="text-gray-600 mt-4">
              The Divine Liturgy is the primary worship service of the Orthodox Church.
              Join us as we celebrate this ancient and beautiful service together.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Additional Services</h2>
            <p className="text-gray-700 mb-4">
              Our weekly services now include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Weekly Divine Liturgy (Saturdays)</li>
              <li>Vespers</li>
              <li>Catechesis (instruction classes)</li>
              <li>Confession for Orthodox Christians</li>
            </ul>
            <p className="text-gray-600">
              Additional services are held during Great Lent, Holy Week, and major
              feast days. Please check our blog or contact us for the complete schedule
              of special services.
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Attending Services</h2>
          <p className="text-gray-700 mb-4">
            All are welcome to attend our services. If you're new to Orthodox worship,
            feel free to simply observe and participate as you're comfortable.
            All of our services are conducted in English.
          </p>
          <p className="text-gray-700 mb-4">
            We are grateful to the Reverend Lynne Smith and the Church of England communities
            at both Old Clee Church and Christ Church for their hospitality in allowing us
            to use their beautiful church buildings for our worship.
          </p>
          <p className="text-gray-700">
            For questions about our services or Orthodox worship in general,
            please don't hesitate to <a href="/contact" className="text-blue-600 hover:text-blue-800 underline">contact us</a>.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default ServicesPage

export const Head = () => <Seo title="Service Times" />
