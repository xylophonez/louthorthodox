import * as React from "react"
import { CalendarIcon, MapPinIcon } from "@heroicons/react/24/outline"
import { services } from "../data/services"
import site from "../../content/copy/site.json"

const ServiceInfo = () => {
  const upcoming = services
    .map(s => ({ ...s, dateObj: new Date(s.date) }))
    .filter(s => new Date(`${s.date}T${s.time || "23:59"}:00`) >= new Date())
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
    year: "numeric",
  })

  return (
    <div className="h-full rounded-lg overflow-hidden border shadow-sm flex flex-col">
      <div className="p-6 bg-white">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          {site.nextServiceHeading}
        </h2>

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
              <div className="text-sm text-red-600 mt-1">
                This service is cancelled
              </div>
            )}
          </div>
        </div>

        {!isCancelled && (
          <div className="flex items-start gap-3 mt-4">
            <MapPinIcon className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <div className="font-semibold">{next.location}</div>
              <div className="text-gray-600 text-sm">
                {next.address || site.service.address}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Section */}
      {!isCancelled && (
        <div className="flex-1 relative">
          <iframe
            title="map"
            src={next.mapSrc || site.service.mapSrc}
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
