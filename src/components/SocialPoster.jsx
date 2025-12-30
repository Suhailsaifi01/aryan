import { useState } from 'react'

function SocialPoster({ video, hashtags, onPost }) {
  const [selectedPlatforms, setSelectedPlatforms] = useState([])

  const handlePlatformChange = (platform) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const handlePost = () => {
    if (selectedPlatforms.length > 0) {
      // Mock posting - in real app, call Instagram Graph API and YouTube Data API
      onPost(selectedPlatforms)
    }
  }

  return (
    <div className="social-poster">
      <h2>Post to Social Media</h2>
      <video src={video} controls width="400" />
      <p>Hashtags: {hashtags.join(' ')}</p>
      <div>
        <label>
          <input
            type="checkbox"
            checked={selectedPlatforms.includes('Instagram')}
            onChange={() => handlePlatformChange('Instagram')}
          />
          Instagram
        </label>
        <label>
          <input
            type="checkbox"
            checked={selectedPlatforms.includes('YouTube Shorts')}
            onChange={() => handlePlatformChange('YouTube Shorts')}
          />
          YouTube Shorts
        </label>
      </div>
      <button onClick={handlePost} disabled={selectedPlatforms.length === 0}>
        Post Now
      </button>
    </div>
  )
}

export default SocialPoster
