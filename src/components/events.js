import * as React from "react"

const EventItem = ({ title, schedule }) => {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-600">{schedule}</p>
      </div>
    </div>
  )
}

const Events = () => {
  const pinnedEvents = [
    {
      id: 1,
      title: "Typica",
      schedule: "Sundays 10:30am"
    },
    {
      id: 2,
      title: "Icon painting group",
      schedule: "Mondays 10am-12pm"
    }
  ]

  return (
    <div className="p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Events</h2>
      <div className="space-y-4">
        {pinnedEvents.map((event) => (
          <EventItem key={event.id} title={event.title} schedule={event.schedule} />
        ))}
      </div>
    </div>
  )
}

export default Events
