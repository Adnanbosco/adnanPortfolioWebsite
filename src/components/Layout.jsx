import React from 'react';
import { Box } from '@mui/material';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children }) {
  return (
    <Box sx={{ bgcolor: 'background.default', color: 'text.primary', minHeight: '100vh', transition: 'background-color 0.25s ease, color 0.25s ease' }}>
      <Navbar />
      {children}
      <Footer />
    </Box>
  );
}
