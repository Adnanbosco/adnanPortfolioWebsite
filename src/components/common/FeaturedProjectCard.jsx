import React from 'react';
import { Card, CardMedia, CardContent, Chip, Stack, Typography, Button, Box } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function FeaturedProjectCard({ project }) {
  return (
    <Card elevation={0} sx={{ border: '1px solid', borderColor: 'custom.cardBorder', bgcolor: 'background.paper', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia component="img" image={project.image} alt={project.title} sx={{ height: 280, objectFit: 'cover' }} />
      <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          {project.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" sx={{ bgcolor: 'custom.chipBg', color: 'custom.chipText' }} />
          ))}
        </Stack>
        <Typography variant="h4" sx={{ mb: 2, fontSize: { xs: '1.6rem', md: '2rem' } }}>
          {project.title}
        </Typography>
        <Stack spacing={1.5} sx={{ mb: 3 }}>
          {(project.longDescription || [project.description]).map((para, i) => (
            <Typography key={i} variant="body1" color="text.secondary">
              {para}
            </Typography>
          ))}
        </Stack>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 'auto'
          }}
        >
          <Button 
            size="small"
            onClick={() => window.open(project.netlifyLink, "_blank")}
            sx={{ alignSelf: 'flex-start' }}
            >
            View Project
          </Button>
          <Button
            size="small"
            onClick={() => window.open(project.gitLink, "_blank")}
            sx={{ alignSelf: 'flex-start' }}
          >
            Visit Git
          </Button>

        </Box>
      </CardContent>
    </Card>
  );
}
