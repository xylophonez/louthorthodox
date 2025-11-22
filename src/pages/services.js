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
            <h2 className="text-2xl font-semibold mb-4 text-blue-800">Sunday Services</h2>
            <p className="mb-4 text-blue-700 font-medium">
              We hold Typica every Sunday at 10:30am.
            </p>
            
            <p className="text-gray-600 mt-6">
              A Typica is a service in the Orthodox Church that is performed when the Divine Liturgy (the main eucharistic service) cannot be celebrated, such as when a priest is unavailable. The service includes pre-Communion psalms, the specific scriptural readings for the day (Epistle and Gospel), and various prayers and hymns. 
            </p>

             <p className="text-gray-600 mt-6">
              Additional services may held during Great Lent, Holy Week, and major
              feast days. Please check our blog or contact us for the complete schedule
              of special services.
            </p>
             <p className="text-gray-700 mt-6">
            All are welcome to attend our services. If you're new to Orthodox worship,
            feel free to simply observe and participate as you're comfortable.
            All of our services are conducted in English.
          </p>

<p className="text-gray-700 mt-6">
            For questions about our services or Orthodox worship in general,
            please don't hesitate to <a href="/contact" className="text-blue-600 hover:text-blue-800 underline">contact us</a>.
          </p>
          </div>
        </div>
        </div>
      
    </Layout>
  )
}

export default ServicesPage

export const Head = () => <Seo title="Service Times" />
