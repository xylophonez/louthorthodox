import * as React from "react"
import serviceExceptions from "../data/service-exceptions.json"

const ServicesCalendar = () => {
  const [currentDate, setCurrentDate] = React.useState(new Date())

  // Get first day of month and number of days in month
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  
  // Get array of dates for the month
  const dates = Array.from({ length: daysInMonth }, (_, i) => new Date(currentDate.getFullYear(), currentDate.getMonth(), i + 1))

  // Check if a date is a Saturday
  const isSaturday = (date) => date.getDay() === 6

  // Check if it's the first Saturday of the month
  const isFirstSaturday = (date) => {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1)
    const firstSaturday = new Date(firstDayOfMonth)
    const daysToFirstSaturday = (6 - firstDayOfMonth.getDay()) % 7
    firstSaturday.setDate(1 + daysToFirstSaturday)
    return date.getDate() === firstSaturday.getDate()
  }

  // Find exception for a date
  const findException = (date) => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    return serviceExceptions.exceptions.find(ex => ex.date === dateStr)
  }

  // Get service details for a date
  const getServiceDetails = (date) => {
    if (!isSaturday(date)) return null
    
    const exception = findException(date)
    if (exception) {
      // Skip cancelled services - return null so they don't appear
      if (exception.type === 'cancelled') {
        return null
      }
      
      return {
        title: exception.title,
        time: exception.time,
        location: exception.location,
        isException: true
      }
    }

    return {
      title: "Divine Liturgy",
      time: "9:30",
      location: isFirstSaturday(date) ? "Old Clee Church" : "Christ Church",
      isException: false
    }
  }

  // Get previous month
  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  // Get next month
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  // Get all service days for the current month
  const getServiceDays = () => {
    return dates.filter(date => {
        const service = getServiceDetails(date)
        return service !== null // Only include dates that have actual services
      })
      .map(date => ({
        date,
        service: getServiceDetails(date)
      }))
      .sort((a, b) => a.date - b.date)
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Service Calendar</h2>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
          >
            Previous
          </button>
          <div className="font-medium">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </div>
          <button
            onClick={nextMonth}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      </div>

      {/* Desktop Calendar View */}
      <div className="hidden md:grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-medium p-2 bg-gray-50">
            {day}
          </div>
        ))}
        
        {/* Empty cells for days before the first of the month */}
        {Array.from({ length: firstDayOfMonth.getDay() }).map((_, index) => (
          <div key={`empty-${index}`} className="p-2" />
        ))}

        {/* Calendar days */}
        {dates.map(date => {
          const service = getServiceDetails(date)
          const isToday = date.toDateString() === new Date().toDateString()
          
          return (
            <div
              key={date.toISOString()}
              className={`p-2 border rounded min-h-[100px] ${
                service?.isException ? 'bg-purple-50' : isSaturday(date) ? 'bg-blue-50' : ''
              } ${isToday ? 'border-blue-500' : 'border-gray-200'}`}
            >
              <div className="font-medium">{date.getDate()}</div>
              {service && (
                <div className={`mt-1 text-sm ${service.isException ? 'text-purple-700' : 'text-blue-700'}`}>
                  <div className="font-medium">{service.title}</div>
                  <div>{service.time}</div>
                  <div className="text-xs">{service.location}</div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Mobile List View */}
      <div className="md:hidden space-y-4">
        {getServiceDays().map(({ date, service }) => {
          const isToday = date.toDateString() === new Date().toDateString()
          
          return (
            <div
              key={date.toISOString()}
              className={`p-4 border rounded ${
                service?.isException ? 'bg-purple-50' : 'bg-blue-50'
              } ${isToday ? 'border-blue-500' : 'border-gray-200'}`}
            >
              <div className="font-medium">
                {date.toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long'
                })}
              </div>
              <div className={`mt-2 ${service.isException ? 'text-purple-700' : 'text-blue-700'}`}>
                <div className="font-medium">{service.title}</div>
                <div>{service.time}</div>
                <div className="text-sm">{service.location}</div>
                {service.isException && (
                  <div className="text-sm text-purple-600 mt-1 italic">{findException(date)?.description}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ServicesCalendar
