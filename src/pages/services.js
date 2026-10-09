import * as React from "react"
import { graphql } from "gatsby"
import site from "../../content/copy/site.json"
import Layout from "../components/layout"
import Seo from "../components/seo"
import serviceExceptions from "../data/service-exceptions.json"
import ServicesCalendar from "../components/services-calendar"

const ServicesPage = ({ data, location }) => {
  // Get upcoming exceptions within the next month
  const getUpcomingExceptions = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const oneMonthFromNow = new Date(today)
    oneMonthFromNow.setMonth(today.getMonth() + 1)

    return serviceExceptions.exceptions
      .filter(ex => {
        const exDate = new Date(ex.date)
        return exDate >= today && exDate <= oneMonthFromNow
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const upcomingExceptions = getUpcomingExceptions()
  return (
    <Layout location={location} title="Services">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">{site.serviceHeading}</h1>

        <ServicesCalendar />

        {upcomingExceptions.length > 0 && (
          <div className="p-6 border rounded-lg shadow-sm bg-yellow-50 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-800">
              Upcoming Schedule Changes
            </h2>
            <div className="space-y-4">
              {upcomingExceptions.map((ex, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded border-l-4 border-yellow-500"
                >
                  <h3 className="font-semibold text-lg mb-2">{ex.title}</h3>
                  <p className="text-gray-700 mb-1">
                    <strong>Date:</strong>{" "}
                    {new Date(ex.date).toLocaleDateString("en-GB", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-gray-700 mb-1">
                    <strong>Time:</strong> {ex.time}
                  </p>
                  <p className="text-gray-700 mb-1">
                    <strong>Location:</strong> {ex.location}
                  </p>
                  <p className="text-gray-700 mb-1">
                    <strong>Address:</strong> {ex.address}
                  </p>
                  {ex.description && (
                    <p className="text-gray-600 text-sm mt-2">
                      {ex.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-8">
          <div className="p-6 border rounded-lg shadow-sm bg-blue-50">
            <h2 className="text-2xl font-semibold mb-4 text-blue-800">
              {data.markdownRemark.frontmatter.title}
            </h2>
            <p className="mb-4 text-blue-700 font-medium">
              {site.service.title} every{" "}
              {
                [
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ][site.service.weekday]
              }{" "}
              at {site.service.time}.
            </p>
            <div
              className="copy-prose"
              dangerouslySetInnerHTML={{ __html: data.markdownRemark.html }}
            />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ServicesPage

export const Head = () => <Seo title="Service Times" />

export const pageQuery = graphql`
  {
    markdownRemark(frontmatter: { key: { eq: "services" } }) {
      html
      frontmatter {
        title
      }
    }
  }
`
