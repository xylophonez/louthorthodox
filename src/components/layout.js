import * as React from "react"
import Navbar from "./navbar"
import site from "../../content/copy/site.json"

const Layout = ({ location, title, children }) => {
  return (
    <div className="min-h-screen flex flex-col text-[14px]">
      <Navbar />
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 md:px-8 lg:px-16">
        {children}
      </main>
      <footer className="bg-gray-100 py-8 mt-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center text-gray-600">
            <p>{site.footer}</p>
            <p className="mt-2">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
