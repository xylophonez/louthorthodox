import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"

const LocationsPage = ({ location }) => {
  return (
    <Layout location={location} title="Church Locations">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">The Churches where we celebrate the Divine Liturgy each Saturday</h1>
        
        <div className="space-y-12">
          {/* Old Clee Church */}
          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-3xl font-semibold mb-6">Old Clee Church</h2>
            
            <div className="mb-6">
              <img 
                src="/images/old-clee-church.jpg" 
                alt="Old Clee Church exterior" 
                className="w-full max-w-2xl rounded-lg shadow-md"
                onError={(e) => {e.target.style.display = 'none'}}
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-gray-700">
                  Church Lane, Old Clee, Cleethorpes, DN32 8NB
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold mb-2 text-blue-800">Service Schedule</h3>
                <p className="text-blue-700 font-medium">
                  We use Old Clee Church for our services on the <strong>FIRST SATURDAY OF EACH MONTH ONLY</strong>.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Parking</h3>
                <p className="text-gray-700 mb-2">
                  There are a few parking spaces directly outside the church, and further spaces in the streets adjacent to Church Lane, just further on from the church itself, on Drake Avenue, and Frobisher Avenue. These streets are no more than a five-minute walk from the church itself.
                </p>
                <p className="text-gray-600 italic">
                  <strong>Please remember:</strong> if you are parking in the street, please remember to not block anyone's drive.
                </p>
              </div>
            </div>
          </div>

          {/* Christ Church */}
          <div className="p-6 border rounded-lg shadow-sm">
            <h2 className="text-3xl font-semibold mb-6">Christ Church</h2>
            
            <div className="mb-6">
              <img 
                src="/images/christ-church.jpg" 
                alt="Christ Church exterior" 
                className="w-full max-w-2xl rounded-lg shadow-md"
                onError={(e) => {e.target.style.display = 'none'}}
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-gray-700">
                  Grimsby Cleethorpes Road, at the corner of Reynolds Street, DN35 7TR
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold mb-2 text-green-800">Service Schedule</h3>
                <p className="text-green-700 font-medium">
                  We use Christ Church on every Saturday in the month <strong>EXCEPT THE FIRST SATURDAY, WHEN WE ARE AT OLD CLEE</strong>.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Parking</h3>
                <p className="text-gray-700">
                  There is some parking around the streets adjacent to Christ Church, and there is also a council car park within a five-minutes walk from the church. Blue Badge holders can park for free there.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Service Information</h2>
          <p className="text-gray-700 mb-4">
            Our services now include a weekly Divine Liturgy, vespers, catechesis and confession for Orthodox Christians in the Grimsby/Cleethorpes areas.
          </p>
          <p className="text-gray-700">
            We are grateful to the Reverend Lynne Smith, the vicar of Old Clee Church and Christ Church, and the Church of England bishop for Lincoln, for their kindness in allowing us to use these beautiful church buildings for our worship.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default LocationsPage

export const Head = () => <Seo title="Church Locations - Where We Worship" />
