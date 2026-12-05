
import { FastForward, Maximize, Pause, Play, Rewind } from 'lucide-react'
import React, { useRef, useState } from 'react'

function VideoCard({ video }) {
  const [play, SetPlay] = useState(true)
  const videoRef = useRef(null)

  const handlePlay = () => {
    videoRef.current.play()
    SetPlay(true)
  }

  const handlePause = () => {
    videoRef.current.pause()
    SetPlay(false)
  }

  const handleForward = () => {
    videoRef.current.currentTime += 2
  }

  const handleBackward = () => {
    videoRef.current.currentTime -= 2
  }

  const handlefullScreen = () => {
    videoRef.current.requestFullscreen()
  }

  return (
    <div className="h-full min-h-full w-full snap-start flex justify-center items-center py-4">

      <div className="relative">

        <video
          src={video.src}
          title={video.title}
          ref={videoRef}
          playsInline
          muted
          className="h-full max-h-[750px] aspect-[9/16] object-cover rounded-2xl shadow-2xl"
        />

        <div className="absolute right-3 top-1/5 -translate-y-1/2 z-10 flex flex-col gap-3">

          <button
            className="bg-gray-500/80 p-2 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={play ? handlePause : handlePlay}
          >
            {play ? <Pause /> : <Play />}
          </button>

          <button
            onClick={handleForward}
            className="bg-gray-500/80 p-2 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <FastForward />
          </button>

          <button
            onClick={handleBackward}
            className="bg-gray-500/80 p-2 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <Rewind />
          </button>

          <button
            onClick={handlefullScreen}
            className="bg-gray-500/80 p-2 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <Maximize />
          </button>

        </div>
      </div>
    </div>
  )
}

export default VideoCard
