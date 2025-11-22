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
          <div className="space-y-4">

            <div className="flex items-start space-x-4">
              <MapPinIcon className="w-6 h-6 text-[#5D001E]" />
              <div>
            

                <p className="text-gray-600 mb-2">
                  <strong>
                    St Aethelheard's Church<br />
                    East Chapel<br />
                    Louth Cemetery<br />
                    London Road, B1520<br />
                    Louth, Lincolnshire<br />
                    LN11 9QP
                  </strong>
                </p>


              </div>
            </div>

            {/* Warden & Safeguarding Officer */}
            <div>
              <h2 className="text-2xl font-semibold mb-2">Warden & Safeguarding Officer</h2>
              <div className="space-y-2">
                <div className="flex items-start space-x-4">
                  <PhoneIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Barbara Hodgson</h3>
                    <p className="text-gray-600">01472 354103</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <EnvelopeIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-gray-600">barho1954@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-700">
              In a safeguarding emergency, or for advice, contact thirtyone:eight on 0303 003 1111
            </p>


            {/* Warden */}
            <div>
              <h2 className="text-2xl font-semibold mb-2">Warden</h2>
              <div className="space-y-2">
                <div className="flex items-start space-x-4">
                  <PhoneIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Thecla Read</h3>
                    <p className="text-gray-600">01507 610589</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <EnvelopeIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-gray-600">theclaread@icloud.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reader */}
            <div>
              <h2 className="text-2xl font-semibold mb-2">Reader</h2>
              <div className="space-y-2">
                <div className="flex items-start space-x-4">
                  <PhoneIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Nikolai Wall</h3>
                    <p className="text-gray-600">01507 604888</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <EnvelopeIcon className="w-6 h-6 text-[#5D001E]" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-gray-600">jack.wall927@btinternet.com</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Map Section */}
          <div className="h-[400px] rounded-lg overflow-hidden border shadow-sm">
            <iframe
              title="map-st-aethelheards"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2380.988033687248!2d-0.004851523197627755!3d53.36136907229361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48787f861c550451%3A0x5daaab37546f27d4!2sSt%20Aethelheards%20Antiochian%20Greek%20Orthodox%20Church!5e0!3m2!1sen!2suk!4v1763327042202!5m2!1sen!2suk"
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
