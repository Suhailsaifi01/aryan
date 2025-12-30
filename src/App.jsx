import { useState } from 'react'
import { Container, Typography, Box, Paper } from '@mui/material'
import UploadForm from './components/UploadForm'
import VideoGenerator from './components/VideoGenerator'
import SocialPoster from './components/SocialPoster'
import './App.css'

function App() {
  const [script, setScript] = useState('')
  const [reel, setReel] = useState(null)
  const [generatedVideo, setGeneratedVideo] = useState(null)
  const [hashtags, setHashtags] = useState([])

  const handleUpload = (uploadedScript, uploadedReel) => {
    setScript(uploadedScript)
    setReel(uploadedReel)
  }

  const handleGenerate = (videoUrl, tags) => {
    setGeneratedVideo(videoUrl)
    setHashtags(tags)
  }

  const handlePost = (platforms) => {
    // Mock posting
    alert(`Posted to ${platforms.join(', ')} with hashtags: ${hashtags.join(' ')}`)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h3"
          component="h1"
          align="center"
          sx={{ mb: 4, color: 'white', fontWeight: 'bold' }}
        >
          Automation Agent Army for Viral Content
        </Typography>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
          <UploadForm onUpload={handleUpload} />
          {script && <VideoGenerator script={script} reel={reel} onGenerate={handleGenerate} />}
          {generatedVideo && <SocialPoster video={generatedVideo} hashtags={hashtags} onPost={handlePost} />}
        </Paper>
      </Container>
    </Box>
  )
}

export default App
