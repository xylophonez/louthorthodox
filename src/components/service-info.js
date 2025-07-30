import * as React from "react"
import { CalendarIcon, MapPinIcon } from "@heroicons/react/24/outline"

const ServiceInfo = () => {
  // Calculate next Sunday
  const getNextSunday = () => {
    const today = new Date()
    const daysUntilSunday = 7 - today.getDay()
    const nextSunday = new Date(today)
    nextSunday.setDate(today.getDate() + (daysUntilSunday === 0 ? 7 : daysUntilSunday))
    return nextSunday
  }

  const nextSunday = getNextSunday()
  const formattedDate = nextSunday.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <div className="h-full rounded-lg overflow-hidden border shadow-sm flex flex-col">
      {/* Service Time Section */}
      <div className="p-6 bg-white">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Next service</h2>
        <div className="flex items-start gap-3">
          <CalendarIcon className="w-5 h-5 mt-1 flex-shrink-0" />
          <div>
            <div className="text-2xl font-bold">10:00am</div>
            <div>{formattedDate}</div>
          </div>
        </div>
        <div className="flex items-start gap-3 mt-4">
          <MapPinIcon className="w-5 h-5 mt-1 flex-shrink-0" />
          <div>
            <div className="font-semibold">St. Matthew's Church</div>
            <div className="text-gray-600">19 Holme Ave, New Waltham, Grimsby</div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="flex-1 relative">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2366.7245832812906!2d-0.0935988!3d53.5340456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d622a9fa6c7c2d%3A0x8290a52576e8b5b0!2s19%20Holme%20Ave%2C%20New%20Waltham%2C%20Grimsby!5e0!3m2!1sen!2suk!4v1690619433461!5m2!1sen!2suk"
          className="absolute inset-0 w-full h-full"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}

export default ServiceInfo
