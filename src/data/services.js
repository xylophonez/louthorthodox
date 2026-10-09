import serviceExceptions from "./service-exceptions.json"
import site from "../../content/copy/site.json"

const { exceptions } = serviceExceptions

function generateSundays(
  startYear = 2024,
  endYear = new Date().getFullYear() + 3
) {
  let services = []

  for (let year = startYear; year <= endYear; year++) {
    for (let month = 0; month < 12; month++) {
      const date = new Date(year, month, 1)
      while (date.getMonth() === month) {
        if (date.getDay() === site.service.weekday) {
          services.push({
            date: `${year}-${String(month + 1).padStart(2, "0")}-${String(
              date.getDate()
            ).padStart(2, "0")}`,
            title: site.service.title,
            time: site.service.time,
            location: site.service.churchName,
            address: site.service.address,
            mapSrc: site.service.mapSrc,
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

  const exceptionMap = Object.fromEntries(exceptions.map(e => [e.date, e]))

  for (const s of sundays) {
    const ex = exceptionMap[s.date]

    if (!ex) {
      final.push(s)
      continue
    }

    final.push({
      ...s,
      ...ex,
    })
  }

  // Add feast days or weekday services
  for (const ex of exceptions) {
    const already = final.some(s => s.date === ex.date)
    if (!already) {
      final.push(ex)
    }
  }

  return final.sort((a, b) => new Date(a.date) - new Date(b.date))
}

export const services = mergeServices()
