import React from 'react';
import { Box, Typography, Avatar, Stack, Paper, Grid, useTheme } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import Section from './common/Section.jsx';
import { testimonials } from '../data.js';

function Stars({ count }) {
  return (
    <Stack direction="row" spacing={0.3} sx={{ mb: 2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <StarIcon key={i} sx={{ fontSize: 18, color: 'custom.star' }} />
      ))}
    </Stack>
  );
}

export default function Testimonials() {
  const theme = useTheme();

  return (
    <Section id="reviews">
      <Typography variant="overline" sx={{ color: 'primary.main', display: 'block', textAlign: 'center' }}>
        Social proof
      </Typography>
      <Typography variant="h3" sx={{ mt: 1, mb: 6, textAlign: 'center' }}>
        What clients say
      </Typography>

      <Grid container spacing={3}>
        {testimonials.map((t) => {
          const isInk = Boolean(t.highlight);
          return (
            <Grid item xs={12} md={4} key={t.name}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  border: '1px solid',
                  borderColor: isInk ? 'custom.inkBorder' : 'custom.cardBorder',
                  bgcolor: isInk ? 'custom.inkBg' : 'background.paper',
                  color: isInk ? 'custom.inkText' : 'text.primary',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.custom.cardHoverShadow },
                }}
              >
                <Stars count={t.rating} />
                <Typography variant="body1" sx={{ mb: 3, flexGrow: 1, color: isInk ? 'custom.inkText' : 'text.primary', fontStyle: 'italic' }}>
                  "{t.quote}"
                </Typography>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar src={t.avatar} alt={t.name} sx={{ width: 44, height: 44 }} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: isInk ? 'custom.inkText' : 'text.primary' }}>
                      {t.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: isInk ? 'custom.inkTextSecondary' : 'text.secondary' }}>
                      {t.role}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Section>
  );
}
