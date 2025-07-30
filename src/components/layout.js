import * as React from "react"
import Navbar from "./navbar"

const Layout = ({ location, title, children }) => {
  return (
    <div className="min-h-screen" style={{ overflow: 'hidden' }}>
      <div style={{
        transform: 'scale(0.75)',
        transformOrigin: 'top center',
        width: '133.33%',
        marginLeft: '-16.665%'
      }} className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <footer className="bg-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 lg:px-2">
          <div className="text-center text-gray-600">
            <p>Saint Aidan & Saint Maria's Orthodox Christian Mission</p>
            <p className="mt-2">© {new Date().getFullYear()} All rights reserved</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  )
}

export default Layout
