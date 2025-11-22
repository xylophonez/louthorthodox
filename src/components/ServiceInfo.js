import * as React from "react"
import { CalendarIcon, MapPinIcon } from "@heroicons/react/24/outline"
import { services } from "../data/services"

const ServiceInfo = () => {
  const upcoming = services
    .map(s => ({ ...s, dateObj: new Date(s.date) }))
    .filter(s => s.dateObj >= new Date())
    .sort((a, b) => a.dateObj - b.dateObj)

  const next = upcoming[0]

  if (!next) {
    return <div>No upcoming services</div>
  }

  const isCancelled = next.type === "cancelled"

  const formattedDate = next.dateObj.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })

  return (
    <div className="h-full rounded-lg overflow-hidden border shadow-sm flex flex-col">
      <div className="p-6 bg-white">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Next service</h2>

        <div className="flex items-start gap-3">
          <CalendarIcon className="w-5 h-5 mt-1 flex-shrink-0" />

          <div>
            <div className="text-2xl font-bold">
              {isCancelled ? "Cancelled" : next.title}
            </div>

            {!isCancelled && (
              <div className="text-sm text-gray-600">
                {`${formattedDate} at ${next.time}`}
              </div>
            )}

            {isCancelled && (
              <div className="text-sm text-red-600 mt-1">This service is cancelled</div>
            )}
          </div>
        </div>

        {!isCancelled && (
          <div className="flex items-start gap-3 mt-4">
            <MapPinIcon className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <div className="font-semibold">St Aethelheard's Antiochian Greek Orthodox Church</div>
              <div className="text-gray-600 text-sm">{next.location}</div>
            </div>
          </div>
        )}
      </div>

      {/* Map Section */}
      {!isCancelled && (
        <div className="flex-1 relative">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2380.988033687252!2d-0.004851523267489275!3d53.36136907229365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48787f861c550451%3A0x5daaab37546f27d4!2sSt%20Aethelheards%20Antiochian%20Greek%20Orthodox%20Church!5e0!3m2!1sen!2suk!4v1763849464483!5m2!1sen!2suk"
            className="absolute inset-0 w-full h-full"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  )
}

export default ServiceInfo
