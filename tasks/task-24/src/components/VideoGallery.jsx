
import React, { useEffect, useRef } from 'react'
import videos from "../data/videos"
import VideoCard from './VideoCard'

function VideoGallery({ Dark }) {
  const galleryRef = useRef(null)

  useEffect(() => {
    const container = galleryRef.current

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target

        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      })
    }, {
      root: container,
      threshold: 0.7
    })

    const allVideos = container.querySelectorAll('video')

    allVideos.forEach((video) => observer.observe(video))

    return () => observer.disconnect()

  }, [])

  return (
    <div
      ref={galleryRef}
      className={`h-[calc(100vh-80px)] overflow-y-scroll snap-y snap-mandatory flex flex-col items-center ${
        Dark ? 'bg-[#0c0c22]' : 'bg-gray-100'
      }`}
    >
      {videos.map((el) => (
        <div
          key={el.id}
          className="h-full min-h-full w-full snap-start flex justify-center items-center py-4"
        >
          <VideoCard video={el} />
        </div>
      ))}
    </div>
  )
}

export default VideoGallery
