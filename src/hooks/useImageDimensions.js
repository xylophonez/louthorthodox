import { useState, useEffect } from 'react'

const useImageDimensions = (imageSrc) => {
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
    isLoaded: false,
    isTall: false
  })

  useEffect(() => {
    if (!imageSrc) {
      setDimensions({
        width: 0,
        height: 0,
        isLoaded: false,
        isTall: false
      })
      return
    }

    const img = new Image()
    
    img.onload = () => {
      const isTall = img.height > img.width
      setDimensions({
        width: img.width,
        height: img.height,
        isLoaded: true,
        isTall
      })
    }

    img.onerror = () => {
      setDimensions({
        width: 0,
        height: 0,
        isLoaded: true,
        isTall: false
      })
    }

    img.src = imageSrc
  }, [imageSrc])

  return dimensions
}

export default useImageDimensions
