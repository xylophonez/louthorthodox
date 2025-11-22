import { exceptions } from "./service-exceptions"



// 1. Generate every Sunday Typica from 2024–2027
function generateSundays(startYear = 2024, endYear = 2027) {
  let services = []

  for (let year = startYear; year <= endYear; year++) {
    for (let month = 0; month < 12; month++) {
      const date = new Date(year, month, 1)
      while (date.getMonth() === month) {
        if (date.getDay() === 0) { // Sunday
          services.push({
            date: date.toISOString().split("T")[0],
            title: "Typica",
            time: "10:30",
            location: "St Aethelheard's, Louth"
          })
        }
        date.setDate(date.getDate() + 1)
      }
    }
  }

  return services
}

// 2. Merge exceptions (cancel, override, or add extra services)
function mergeServices() {
  const sundays = generateSundays()
  const final = []

  const exceptionMap = Object.fromEntries(
    exceptions.map(e => [e.date, e])
  )

  for (const s of sundays) {
    const ex = exceptionMap[s.date]

    if (!ex) {
      final.push(s)
      continue
    }

    if (ex.type === "cancelled") continue

    final.push({
      ...s,
      ...ex
    })
  }

  // Add feast days or weekday services
  for (const ex of exceptions) {
    const already = final.some(s => s.date === ex.date)
    if (!already && ex.type !== "cancelled") {
      final.push(ex)
    }
  }

  return final.sort((a, b) => new Date(a.date) - new Date(b.date))
}

export const services = mergeServices()

