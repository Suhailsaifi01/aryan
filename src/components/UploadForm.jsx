import { useState } from 'react'
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  IconButton,
} from '@mui/material'
import { CloudUpload, Send } from '@mui/icons-material'

function UploadForm({ onUpload }) {
  const [scriptText, setScriptText] = useState('')
  const [reelFile, setReelFile] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    onUpload(scriptText, reelFile)
  }

  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
          Upload Viral Script and Content Reel
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            multiline
            rows={6}
            label="Viral Script"
            placeholder="Enter your viral script here..."
            value={scriptText}
            onChange={(e) => setScriptText(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Button
              variant="outlined"
              component="label"
              startIcon={<CloudUpload />}
              sx={{ mr: 2 }}
            >
              Upload Reel
              <input
                type="file"
                accept="video/*"
                hidden
                onChange={(e) => setReelFile(e.target.files[0])}
              />
            </Button>
            {reelFile && (
              <Typography variant="body2" color="textSecondary">
                {reelFile.name}
              </Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<Send />}
              sx={{
                borderRadius: 28,
                px: 4,
                py: 1.5,
                fontWeight: 'bold',
                textTransform: 'none',
                background: 'linear-gradient(45deg, #4CAF50 30%, #81C784 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4CAF50 30%, #81C784 90%)',
                  transform: 'scale(1.05)',
                },
              }}
            >
              Upload
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default UploadForm
