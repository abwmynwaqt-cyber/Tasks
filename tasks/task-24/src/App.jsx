import Header from "./components/Header"
import { useState } from 'react'
import VideoGallery from "./components/VideoGallery"

function App() {
  const[dark,SetDark]=useState(true)

  return (
    <div className={`${dark ? 'bg-[#121232] text-white' : 'bg-white text-gray-900'} min-h-screen`}>
    <Header Dark={dark} SetDark={SetDark}/>
    <VideoGallery Dark={dark}/>
      </div>
  )
}

export default App
