import React, { useState, useMemo } from 'react';
import { Box, Grid, Typography, Chip, Stack, Button, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Section from '../components/common/Section.jsx';
import ProjectCard from '../components/common/ProjectCard.jsx';
import { projects } from '../data.js';

const categories = ['All', 'UI/UX Design', 'Frontend Development', 'Landing Pages'];

export default function ProjectsPage() {
  const theme = useTheme();
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () => (category === 'All' ? projects : projects.filter((p) => p.category === category)),
    [category]
  );

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box sx={{ pt: `${theme.layout.headerHeight}px` }}>
      <Section id="projects-hero" sx={{ pb: { xs: '32px', md: '32px' } }}>
        <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
          Portfolio
        </Typography>
        <Typography variant="h2" sx={{ mt: 1, mb: 2, fontSize: { xs: '2.2rem', md: '3rem' } }}>
          All Projects
        </Typography>
        <Typography variant="h6" component="p" sx={{ color: 'text.secondary', fontWeight: 400, maxWidth: 640, mb: 5 }}>
          A complete look at my work across frontend development and landing pages.
        </Typography>

        {/* <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          {categories.map((cat) => {
            const active = cat === category;
            return (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setCategory(cat)}
                sx={{
                  px: 1,
                  py: 2.4,
                  fontWeight: 600,
                  cursor: 'pointer',
                  bgcolor: active ? 'primary.main' : 'transparent',
                  color: active ? '#fff' : 'text.secondary',
                  border: '1px solid',
                  borderColor: active ? 'primary.main' : 'divider',
                  '&:hover': { bgcolor: active ? 'primary.main' : 'custom.chipBg' },
                }}
              />
            );
          })}
        </Stack> */}
      </Section>

      <Section id="projects-grid" sx={{ pt: 0 }}>
        {filtered.length > 0 ? (
          <Grid container spacing={4}>
            {filtered.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project.slug}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', py: 8 }}>
            No projects in this category yet.
          </Typography>
        )}
      </Section>

      <Section id="projects-cta" alt>
        <Box sx={{ textAlign: 'center', maxWidth: 840, mx: 'auto' }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            Grateful for your time here
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
            Every project reflects my journey of learning and building.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Looking forward to what comes next.
          </Typography>
          {/* <Button
            variant="contained"
            size="large"
            disableElevation
            endIcon={<ArrowForwardIcon />}
            component="a"
            href="/#contact"
          >
            Start a project
          </Button> */}
        </Box>
      </Section>
    </Box>
  );
}
