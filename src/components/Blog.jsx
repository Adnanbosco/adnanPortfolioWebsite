import React from 'react';
import { Box, Grid, Typography, Card, CardMedia, CardContent, Chip, Stack, Button, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Section from './common/Section.jsx';
import { blogPosts } from '../data.js';

export default function Blog() {
  const theme = useTheme();

  return (
    <Section id="blog" alt>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-end" flexWrap="wrap" gap={2} sx={{ mb: 6 }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            Thoughts
          </Typography>
          <Typography variant="h3" sx={{ mt: 1 }}>
            From the blog
          </Typography>
        </Box>
        <Button endIcon={<ArrowForwardIcon />}>All articles</Button>
      </Stack>

      <Grid container spacing={4}>
        {blogPosts.map((post) => (
          <Grid item xs={12} md={4} key={post.title}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'custom.cardBorder',
                bgcolor: 'background.paper',
                height: '100%',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.custom.cardHoverShadow },
              }}
            >
              <CardMedia component="img" image={post.image} alt={post.title} sx={{ height: 190, objectFit: 'cover' }} />
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                  <Chip label={post.category} size="small" sx={{ bgcolor: 'custom.chipBg', color: 'custom.chipText' }} />
                  <Typography variant="caption" color="text.secondary">
                    {post.date}
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ mb: 1, fontSize: '1.1rem' }}>
                  {post.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {post.excerpt}
                </Typography>
                <Button size="small" endIcon={<ArrowForwardIcon fontSize="small" />}>
                  Read more
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
