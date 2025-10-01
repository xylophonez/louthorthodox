import * as React from "react"
import { CalendarIcon, MapPinIcon } from "@heroicons/react/24/outline"
import serviceExceptions from "../data/service-exceptions.json"

const ServiceInfo = () => {
  // Calculate next Saturday
  const getNextSaturday = () => {
    const today = new Date()
    const daysUntilSaturday = (6 - today.getDay()) % 7
    const nextSaturday = new Date(today)
    nextSaturday.setDate(today.getDate() + (daysUntilSaturday === 0 ? 7 : daysUntilSaturday))
    return nextSaturday
  }

  // Determine if it's the first Saturday of the month
  const isFirstSaturday = (date) => {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1)
    const firstSaturday = new Date(firstDayOfMonth)
    const daysToFirstSaturday = (6 - firstDayOfMonth.getDay()) % 7
    firstSaturday.setDate(1 + daysToFirstSaturday)
    return date.getDate() === firstSaturday.getDate()
  }

  // Check for service exceptions
  const findException = (date) => {
    const dateStr = date.toISOString().split('T')[0]
    return serviceExceptions.exceptions.find(ex => ex.date === dateStr)
  }

  // Find the next non-cancelled Saturday
  const getNextNonCancelledSaturday = () => {
    let saturday = getNextSaturday()
    let attempts = 0
    const maxAttempts = 10 // Prevent infinite loop
    
    while (attempts < maxAttempts) {
      const exception = findException(saturday)
      if (!exception || exception.type !== 'cancelled') {
        return { date: saturday, exception }
      }
      
      // Move to next Saturday
      saturday = new Date(saturday)
      saturday.setDate(saturday.getDate() + 7)
      attempts++
    }
    
    // Fallback to next Saturday if we can't find a non-cancelled one
    return { date: getNextSaturday(), exception: null }
  }

  const { date: nextSaturday, exception } = getNextNonCancelledSaturday()
  const isFirstSat = isFirstSaturday(nextSaturday)
  
  const formattedDate = nextSaturday.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  // Church details based on schedule or exception
  const churchInfo = exception
    ? {
        name: exception.location,
        address: exception.address,
        mapSrc: exception.mapSrc
      }
    : isFirstSat 
      ? {
          name: "Old Clee Church",
          address: "Church Lane, Old Clee, Cleethorpes, DN32 8NB",
          mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2367.123!2d-0.0234567!3d53.5456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOld%20Clee%20Church!5e0!3m2!1sen!2suk!4v1690619433461!5m2!1sen!2suk"
        }
      : {
          name: "Christ Church",
          address: "Grimsby Cleethorpes Road, corner of Reynolds Street, DN35 7TR",
          mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2367.456!2d-0.0345678!3d53.5567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChrist%20Church%20Cleethorpes!5e0!3m2!1sen!2suk!4v1690619433461!5m2!1sen!2suk"
        }

  return (
    <div className="h-full rounded-lg overflow-hidden border shadow-sm flex flex-col">
      {/* Service Time Section */}
      <div className="p-6 bg-white">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Next service</h2>
          <div className="flex items-start gap-3">
            <CalendarIcon className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <div className="text-2xl font-bold">{exception ? exception.title : "Divine Liturgy"}</div>
              <div className="text-sm text-gray-600">
                {exception ? `Saturday at ${exception.time}` : "Saturday at 9:30am"}
              </div>
              <div>{formattedDate}</div>
              {exception && (
                <div className="text-sm text-blue-600 mt-1">{exception.description}</div>
              )}
            </div>
          </div>
        <div className="flex items-start gap-3 mt-4">
          <MapPinIcon className="w-5 h-5 mt-1 flex-shrink-0" />
          <div>
            <div className="font-semibold">{churchInfo.name}</div>
            <div className="text-gray-600 text-sm">{churchInfo.address}</div>
            {isFirstSat && (
              <div className="text-xs text-blue-600 mt-1">First Saturday of the month</div>
            )}
          </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">
          <a href="/locations" className="text-blue-600 hover:text-blue-800 underline">
            View all locations & parking info
          </a>
        </div>
      </div>

      {/* Map Section */}
      <div className="flex-1 relative">
        <iframe
          title="map"
          src={churchInfo.mapSrc}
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
