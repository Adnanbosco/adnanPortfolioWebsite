import React from 'react';
import { Box, Grid, Typography, Stack, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import Section from './common/Section.jsx';
import ProjectCard from './common/ProjectCard.jsx';
import FeaturedProjectCard from './common/FeaturedProjectCard.jsx';
import { projects } from '../data.js';

export default function Work() {
  const navigate = useNavigate();
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured).slice(0, 2);

  return (
    <Section id="work">
      <Stack direction="row" justifyContent="space-between" alignItems="flex-end" flexWrap="wrap" gap={2} sx={{ mb: 6 }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            Portfolio
          </Typography>
          <Typography variant="h3" sx={{ mt: 1 }}>
            Projects made
          </Typography>
        </Box>
        <Button onClick={() => navigate('/projects')}>
          All projects
        </Button>
      </Stack>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          {featured && <FeaturedProjectCard project={featured} />}
        </Grid>
        <Grid item xs={12} md={6}>
          <Stack spacing={4} sx={{ height: '100%' }}>
            {rest.map((project) => (
              <Box key={project.slug} sx={{ flex: 1 }}>
                <ProjectCard project={project} />
              </Box>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}
