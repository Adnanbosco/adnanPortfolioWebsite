import React from 'react';
import { Box, Grid, Typography, Paper, Stack, useTheme } from '@mui/material';
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import Section from './common/Section.jsx';
import { skills } from '../data.js';

const icons = {
  design: BrushOutlinedIcon,
  code: CodeOutlinedIcon,
  rocket: RocketLaunchOutlinedIcon,
};

export default function Skills() {
  const theme = useTheme();

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section id="skills" alt>
      <Stack direction="row" alignItems="baseline" spacing={2} sx={{ mb: 6 }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            Skills I Have
          </Typography>
          <Typography variant="h3" sx={{ mt: 1 }}>
            Skills
          </Typography>
        </Box>
      </Stack>

      <Grid container spacing={3}>
        {skills.map((service) => {
          const Icon = icons[service.icon];
          const isInk = Boolean(service.highlight);
          return (
            <Grid item xs={12} md={4} key={service.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  border: '1px solid',
                  borderColor: isInk ? 'custom.inkBorder' : 'custom.cardBorder',
                  bgcolor: isInk ? 'custom.inkBg' : 'background.paper',
                  color: isInk ? 'custom.inkText' : 'text.primary',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.custom.cardHoverShadow,
                    border: '1px #F1600F solid'
                  },
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 3,
                    bgcolor: isInk ? 'rgba(241,96,15,0.18)' : 'custom.chipBg',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Icon />
                </Box>
                <Typography variant="h6" sx={{ mb: 1.5, color: isInk ? 'custom.inkText' : 'text.primary' }}>
                  {service.title}
                </Typography>
                <Typography variant="body2" sx={{ color: isInk ? 'custom.inkTextSecondary' : 'text.secondary' }}>
                  {service.description}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Section>
  );
}
