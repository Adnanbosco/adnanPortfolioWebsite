import React from 'react';
import { Box, Grid, Typography, Chip, Stack } from '@mui/material';
import Section from './common/Section.jsx';
import { languages } from '../data.js';
import myPhotoImage from '../images/myPhoto.png'
export default function About() {
  return (
    <Section id="about" alt>
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={5}>
         <Box
            sx={{
              width: '100%',
              height: 500,          // fixed container height
              borderRadius: 3,
              overflow: 'hidden',   // crop anything beyond 400px
              display: 'block',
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
        </Grid>
        <Grid item xs={12} md={7}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            About me
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 3 }}>
            A bit about who I am
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Passionate about learning new technologies and solving problems. I have learned multiple programming languages and enjoy building personal web development projects while continuously expanding my technical skills. Skilled in using AI-assisted development tools(chatGPT, Claude, Copilot), writing effective prompts to generate high-quality code, understanding code patterns, and adapting to existing codebases to develop consistent, maintainable solutions.
          </Typography>
          {/* <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            I believe the best interfaces are the ones you barely notice — they simply get out of
            the way. Outside of client work, I'm usually hiking somewhere or on the hunt for a
            decent espresso.
          </Typography> */}

          <Typography variant="overline" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
            Languages
          </Typography>
          <Stack direction="row" flexWrap="wrap" useFlexGap gap={1}>
            {languages.map((item) => (
              <Chip key={item} label={item} variant="outlined" sx={{ borderColor: 'divider' }} />
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}
