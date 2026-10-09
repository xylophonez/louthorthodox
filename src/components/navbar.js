import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"
import { PhoneIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import site from "../../content/copy/site.json"
const navConfig = { ...site.nav, phoneNumber: site.contact.phone }

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = event => {
      const mobileMenu = document.getElementById("mobile-menu")
      const menuButton = document.getElementById("menu-button")

      if (
        isMenuOpen &&
        mobileMenu &&
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isMenuOpen])

  return (
    <nav className="bg-[#5D001E] text-white py-4 relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo and Church Name Section */}
        <div className="flex items-center space-x-1">
          {/* Circle-framed logo placeholder */}
          <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center">
            <Link to="/">
              <StaticImage
                src="../images/icon.jpg"
                alt="aethelheard icon"
                className="w-full h-full object-cover"
                placeholder="blurred"
                layout="constrained"
              />
            </Link>
          </div>

          {/* Church Name */}
          <div className="flex flex-col">
            <span className="font-semibold text-sm lg:text-base">
              {navConfig.siteTitle.main}
            </span>
            <span className="text-xs lg:text-sm">
              {navConfig.siteTitle.sub}
            </span>
          </div>
        </div>

        {/* Vertical Divider - Hidden on Mobile */}
        <div className="hidden lg:block h-8 w-px bg-white/30 ml-1 mr-2"></div>

        {/* Navigation Links - Hidden on Mobile */}
        <div className="hidden lg:flex items-center mr-2">
          {navConfig.links.map((link, index) => (
            <React.Fragment key={index}>
              <Link
                to={link.target}
                className="text-white hover:text-gray-200 px-2"
              >
                {link.text}
              </Link>
              {index < navConfig.links.length - 1 && (
                <div className="h-4 w-px bg-white/20 mx-2"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Phone Number - Hidden on Mobile */}
        <div className="hidden lg:flex items-center space-x-2 text-white">
          <PhoneIcon className="h-5 w-5" />
          <span>{navConfig.phoneNumber}</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="menu-button"
          className="lg:hidden z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`
            fixed inset-0 bg-black/50 transition-opacity duration-300
            ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
            lg:hidden
          `}
        />

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`
            fixed top-0 right-0 h-full w-64 bg-[#5D001E] transform transition-transform duration-300 ease-in-out
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
            lg:hidden
            flex flex-col
            pt-20 px-4
            z-50
          `}
        >
          {/* Close button */}
          <button
            className="absolute top-4 right-4"
            onClick={() => setIsMenuOpen(false)}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
          {/* Mobile Navigation Links */}
          <div className="flex flex-col gap-4">
            {navConfig.links.map((link, index) => (
              <Link
                key={index}
                to={link.target}
                className="text-white hover:text-gray-200 px-3 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.text}
              </Link>
            ))}
          </div>

          {/* Mobile Phone Number - At Bottom */}
          <div className="mt-auto mb-8 flex items-center space-x-2 text-white px-3">
            <PhoneIcon className="h-5 w-5" />
            <span>{navConfig.phoneNumber}</span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
