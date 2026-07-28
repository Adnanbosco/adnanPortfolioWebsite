import React from 'react';
import { Box, Container } from '@mui/material';
import { layout } from '../../theme.js';

/**
 * Consistent section wrapper used by every section on the page.
 * - `alt` switches to the alternating (subtle) section background.
 * - `id` sets the scroll-target anchor used by nav links.
 * - `disableY` removes vertical section padding (used sparingly, e.g. footer).
 */
export default function Section({ id, alt = false, disableY = false, children, sx = {}, containerSx = {} }) {
  return (
    <Box
      id={id}
      component="section"
      sx={[
        {
          bgcolor: alt ? 'custom.sectionAlt' : 'background.default',
          transition: 'background-color 0.25s ease',
          py: disableY ? 0 : { xs: `${layout.sectionPaddingY.xs}px`, md: `${layout.sectionPaddingY.md}px` },
        },
        sx,
      ]}
    >
      <Container
        disableGutters
        sx={{
          maxWidth: `${layout.containerMaxWidth}px !important`,
          mx: 'auto',
          px: {
            xs: `${layout.containerPaddingX.xs}px`,
            sm: `${layout.containerPaddingX.sm}px`,
            md: `${layout.containerPaddingX.md}px`,
          },
          ...containerSx,
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
