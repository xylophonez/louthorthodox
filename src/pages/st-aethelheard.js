import * as React from "react"
import { StaticImage } from "gatsby-plugin-image"
import Layout from "../components/layout"
import Seo from "../components/seo"

const SaintAethelheardPage = ({ location }) => {
  return (
    <Layout location={location} title="Saint Aethelheard of Canterbury">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Saint Aethelheard of Canterbury</h1>
        
        {/* Saint Aethelheard Image */}
        <div className="flex justify-center mb-8">
          <div className="max-w-md">
            <StaticImage 
              src="../images/aethelheard.jpg" 
              alt="Saint Aethelheard" 
              className="w-full h-auto rounded-lg shadow-lg"
              placeholder="blurred"
              layout="constrained"
            />
            <p className="text-center text-sm text-gray-600 mt-2 italic">
              Saint Aethelheard of Canterbury
            </p>
          </div>
        </div>
        
        <div className="prose prose-lg max-w-none">
          <p className="mb-6">
            There was a monastery in the centre of the market town of Louth, Lincolnshire, as early as the 7th century AD. It was here that Aethelheard was Abbot a century later. At this time, the Christian Church in Britain was still part of the one Holy Universal Apostolic Church, before the division between East and West in AD 1054. Early Christian missionaries to Britain had brought the faith as it had been taught by the apostles and established by the Holy Fathers: it was this faith that St Aethelheard defended throughout his life.
          </p>

          <p className="mb-6">
            St Aethelheard was made 15th Archbishop of Canterbury in AD 792 and for the next nine years found himself in the midst of political turmoil. Peace was eventually restored to Canterbury and henceforth St Aethelheard determined to maintain the Universal Faith unchanged. He insisted that all bishops sign a declaration of faith in the Holy and Undivided Trinity: which is why the words Guard the True Faith: Worship the Holy and Undivided Trinity are written on his icon. When Archbishop Aethelheard died on 12th May 805 AD he was mourned as a great and holy man. His tomb became a place of pilgrimage until it was suppressed as part of the Normanisation of England in the 11th century.
          </p>

          <blockquote className="border-l-4 border-gray-300 pl-6 italic mb-6 text-gray-700">
            <p className="mb-1">
              "In truth you were revealed to your flock as a rule of faith,
            </p>
            <p className="mb-1">
              An image of humility and a teacher of abstinence;
            </p>
            <p className="mb-1">
              Your humility exalted you;
            </p>
            <p className="mb-1">
              Your poverty enriched you.
            </p>
            <p className="mb-1">
              Hierarch Father Aethelheard,
            </p>
            <p className="mb-0">
              Entreat Christ our God that our souls may be saved."
            </p>
          </blockquote>

          <p className="text-right text-sm text-gray-600 italic">
            - Troparion of St Aethelheard
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default SaintAethelheardPage

export const Head = () => <Seo title="Saint Aethelheard of Canterbury" />
