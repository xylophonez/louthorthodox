import * as React from "react"
import { services } from "../data/services"
import site from "../../content/copy/site.json"

const ServicesCalendar = () => {
  const [currentDate, setCurrentDate] = React.useState(new Date())

  // Monday-start index: 0 = Mon, 6 = Sun
  const getMondayStartDay = date => (date.getDay() + 6) % 7

  // Basic month data
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Build array of dates in the visible month
  const dates = Array.from({ length: daysInMonth }, (_, i) => {
    return new Date(year, month, i + 1)
  })

  // Convert services to a map for fast lookup
  const serviceMap = Object.fromEntries(services.map(s => [s.date, s]))

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1))
  }

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">{site.calendarHeading}</h2>

        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="px-3 py-1 text-sm bg-gray-100 rounded"
          >
            Previous
          </button>

          <div className="font-medium">
            {currentDate.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </div>

          <button
            onClick={nextMonth}
            className="px-3 py-1 text-sm bg-gray-100 rounded"
          >
            Next
          </button>
        </div>
      </div>

      {/* Desktop Calendar */}
      <div className="hidden md:grid grid-cols-7 gap-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
          <div key={day} className="text-center font-medium p-2 bg-gray-50">
            {day}
          </div>
        ))}

        {/* Empty cells before the first Monday-aligned day */}
        {Array.from({ length: getMondayStartDay(firstDay) }).map((_, i) => (
          <div key={`empty-${i}`} className="p-2" />
        ))}

        {/* Days */}
        {dates.map(date => {
          const dateKey = `${year}-${String(month + 1).padStart(
            2,
            "0"
          )}-${String(date.getDate()).padStart(2, "0")}`
          const service = serviceMap[dateKey] || null
          const cancelled = service?.type === "cancelled"

          return (
            <div
              key={dateKey}
              className={`p-2 border rounded min-h-[100px] ${
                service
                  ? cancelled
                    ? "bg-red-50 border-red-300"
                    : "bg-blue-50 border-blue-300"
                  : "bg-white"
              }`}
            >
              <div className="font-medium">{date.getDate()}</div>

              {service && !cancelled && (
                <div className="mt-1 text-sm text-blue-700">
                  <div className="font-medium">{service.title}</div>
                  <div>{service.time}</div>
                  <div className="text-xs">{service.location}</div>
                </div>
              )}

              {cancelled && (
                <div className="mt-1 text-sm text-red-700 font-medium">
                  Cancelled
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Mobile list */}
      <div className="md:hidden space-y-4">
        {services
          .filter(s => {
            const d = new Date(s.date)
            return d.getFullYear() === year && d.getMonth() === month
          })
          .map(s => {
            const dateObj = new Date(s.date)
            const cancelled = s.type === "cancelled"

            return (
              <div
                key={s.date}
                className={`p-4 border rounded ${
                  cancelled
                    ? "bg-red-50 border-red-300"
                    : "bg-blue-50 border-blue-300"
                }`}
              >
                <div className="font-medium">
                  {dateObj.toLocaleDateString("en-GB", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </div>

                {!cancelled && (
                  <div className="mt-2 text-blue-700">
                    <div className="font-medium">{s.title}</div>
                    <div>{s.time}</div>
                    <div className="text-sm">{s.location}</div>
                  </div>
                )}

                {cancelled && (
                  <div className="mt-2 text-red-700 font-medium">Cancelled</div>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default ServicesCalendar
