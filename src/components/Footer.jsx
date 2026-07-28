import React from 'react';
import { Stack, Typography } from '@mui/material';
import Section from './common/Section.jsx';

export default function Footer() {
  return (
    <Section disableY sx={{ borderTop: '1px solid', borderColor: 'divider', py: '32px' }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={1.5}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} AdnanWork. All rights reserved.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Built with React &amp; Material UI
        </Typography>
      </Stack>
    </Section>
  );
}
