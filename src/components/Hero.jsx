import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, Typography, Button, Chip, Stack, useTheme } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import Section from './common/Section.jsx';
import myPhotoImage from '../images/myPhoto.png'

export default function Hero() {
  const theme = useTheme();
  const navigate = useNavigate();
  
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section
      id="hero"
      sx={{
        pt: { xs: `${theme.layout.headerHeight + 48}px`, md: `${theme.layout.headerHeight + 88}px` },
        pb: { xs: '64px', md: '96px' },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.primary.main}22 0%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Grid container spacing={6} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid item xs={12} md={6}>
          {/* <Chip
            icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: 'primary.main !important' }} />}
            label="Available for work"
            variant="outlined"
            sx={{ mb: 3, borderColor: 'primary.main', color: 'primary.main', bgcolor: 'custom.availableBg' }}
          /> */}
          <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '3.6rem' }, mb: 3, lineHeight: 1.1 }}>
            Hi, I'm <Box component="span" sx={{ color: 'primary.main' }}>Adnan</Box>
          </Typography>
          <Typography variant="h5" component="p" sx={{ color: 'text.secondary', fontWeight: 400, mb: 4, maxWidth: 520 }}>
            Experienced <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Frontend Developer</Box>. I build digital products fast, clean and accessible.
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Button
              variant="contained"
              size="large"
              disableElevation
              color="secondary"
              // endIcon={<KeyboardArrowDownIcon />}
              onClick={() => navigate('/projects')}
              sx={{ bgcolor: 'secondary.main', '&:hover': { bgcolor: 'secondary.main', opacity: 0.9 } }}
            >
              my work
            </Button>
            {/* <Button variant="outlined" size="large" color="secondary" onClick={() => handleNav('#contact')}>
              Get in touch
            </Button> */}
          </Stack>

          <Stack direction="row" spacing={4} sx={{ mt: 5, pt: 4, borderTop: '1px solid', borderColor: 'divider', maxWidth: 480 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>7+</Typography>
              <Typography variant="body2" color="text.secondary">Projects</Typography>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>8+</Typography>
              <Typography variant="body2" color="text.secondary">Coding Languages</Typography>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>600D+</Typography>
              <Typography variant="body2" color="text.secondary">Coding Time</Typography>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>1y</Typography>
              <Typography variant="body2" color="text.secondary">Experience</Typography>
            </Box>
          </Stack>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'relative', maxWidth: 440, mx: 'auto' }}>
            {/* <Box
              component="img"
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
              alt="Portrait of Eliott"
              sx={{
                width: '100%',
                borderRadius: 4,
                boxShadow: theme.custom.heroGlowShadow,
                display: 'block',
                height: '440px'
              }}
            /> */}
            <Box
              sx={{
                width: '100%',
                height: 500,          // fixed container height
                borderRadius: 3,
                overflow: 'hidden',   // crop anything beyond 400px
                display: 'block',
                boxShadow: theme.custom.heroGlowShadow,
              }}
            >
              <Box
                component="img"
                src={myPhotoImage}
                alt="Eliott at work"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectPosition: 'top', // align image from the top
                  objectFit: 'cover', // fills container without distortion
                  display: 'block',
                }}
              />
            </Box>
            {/* <Chip
              icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: '#ffffff !important' }} />}
              label="Open to projects"
              sx={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                bgcolor: 'primary.main',
                color: '#fff',
                fontWeight: 700,
                px: 0.5,
                boxShadow: theme.custom.cardHoverShadow,
              }}
            /> */}
          </Box>
        </Grid>
      </Grid>
    </Section>
  );
}
