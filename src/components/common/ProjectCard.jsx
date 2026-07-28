import React from 'react';
import { Card, CardMedia, CardContent, Chip, Stack, Typography, Button, useTheme, Box } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function ProjectCard({ project }) {
  const theme = useTheme();
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'custom.cardBorder',
        bgcolor: 'background.paper',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        // '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.custom.cardHoverShadow },
        // '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.custom.cardHoverShadow, border: '1px #F1600F solid' },
      }}
    >
      <CardMedia component="img" image={project.image} alt={project.title} 
      sx={{ height: 220, objectFit: 'cover' }} />
      <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" spacing={1} sx={{  display:'flex', flexWrap:'wrap' }}>
          {project.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" sx={{ bgcolor: 'custom.chipBg', color: 'custom.chipText' }} />
          ))}
        </Stack>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
          {project.description}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Button size="small" onClick={() => window.open(project.netlifyLink, "_blank")} sx={{ alignSelf: 'flex-start' }}>
            View Project
          </Button>
          <Button size="small" onClick={() => window.open(project.gitLink, "_blank")} sx={{ alignSelf: 'flex-start' }}>
            View Git
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
