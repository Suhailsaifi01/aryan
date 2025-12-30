import { useState } from 'react'
import {
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Box,
} from '@mui/material'
import { PlayArrow, Movie } from '@mui/icons-material'

function VideoGenerator({ script, reel, onGenerate }) {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateVideo = async () => {
    setIsGenerating(true)
    // Mock video generation - in real app, call API like RunwayML or Pika Labs
    setTimeout(() => {
      const mockVideoUrl = 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4' // Placeholder 8K video
      const mockHashtags = ['#viral', '#content', '#automation', '#ai', '#shorts']
      onGenerate(mockVideoUrl, mockHashtags)
      setIsGenerating(false)
    }, 3000) // Simulate 3 second generation
  }

  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
          Generate 8K Video
        </Typography>
        <Alert severity="info" sx={{ mb: 2 }}>
          <strong>Script Preview:</strong> {script.substring(0, 100)}...
        </Alert>
        {reel && (
          <Alert severity="success" sx={{ mb: 2 }}>
            <strong>Reel Uploaded:</strong> {reel.name}
          </Alert>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="contained"
            size="large"
            onClick={generateVideo}
            disabled={isGenerating}
            startIcon={isGenerating ? <CircularProgress size={20} /> : <Movie />}
            sx={{
              borderRadius: 28,
              px: 4,
              py: 1.5,
              fontWeight: 'bold',
              textTransform: 'none',
              background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
                transform: 'scale(1.05)',
              },
            }}
          >
            {isGenerating ? 'Generating...' : 'Generate Video'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default VideoGenerator
