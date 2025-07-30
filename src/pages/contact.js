import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline"

const ContactPage = ({ location }) => {
  return (
    <Layout location={location} title="Contact">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <PhoneIcon className="w-6 h-6 text-[#5D001E]" />
                <div>
                  <h3 className="font-medium">Phone</h3>
                  <p className="text-gray-600">07936 508413</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <EnvelopeIcon className="w-6 h-6 text-[#5D001E]" />
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-gray-600">[Email to be added]</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPinIcon className="w-6 h-6 text-[#5D001E]" />
                <div>
                  <h3 className="font-medium">Location</h3>
                  <p className="text-gray-600">[Address to be added]</p>
                  <p className="text-gray-600">Grimsby, UK</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="h-[400px] rounded-lg overflow-hidden border shadow-sm">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2366.7245832812906!2d-0.0935988!3d53.5340456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d622a9fa6c7c2d%3A0x8290a52576e8b5b0!2s19%20Holme%20Ave%2C%20New%20Waltham%2C%20Grimsby!5e0!3m2!1sen!2suk!4v1690619433461!5m2!1sen!2suk"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ContactPage

export const Head = () => <Seo title="Contact Us" />
