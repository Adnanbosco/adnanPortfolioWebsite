import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  useScrollTrigger,
  useTheme,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { navLinks } from '../data.js';
import { useColorMode } from '../context/ColorModeContext.jsx';
import { layout } from '../theme.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 10 });
  const theme = useTheme();
  const { mode, toggleMode } = useColorMode();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (link) => {
    setOpen(false);
    if (link.isRoute) {
      navigate(link.href);
      return;
    }
    if (location.pathname !== '/') {
      navigate('/' + link.href);
      return;
    }
    const el = document.querySelector(link.href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const ModeToggle = ({ sx }) => (
    <IconButton
      onClick={toggleMode}
      aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      sx={{ border: '1px solid', borderColor: 'divider', ...sx }}
    >
      {mode === 'dark' ? <Brightness7Icon fontSize="small" /> : <Brightness4Icon fontSize="small" />}
    </IconButton>
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? theme.custom.navBgScrolled : 'transparent',
        backdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
        borderBottom: '1px solid',
        borderColor: scrolled ? theme.custom.navBorderScrolled : 'transparent',
        transition: 'all 0.25s ease',
        color: 'text.primary',
      }}
    >
      <Container
        disableGutters
        sx={{
          maxWidth: `${layout.containerMaxWidth}px !important`,
          mx: 'auto',
          px: { xs: '20px', sm: '24px', md: '32px' },
        }}
      >
        <Toolbar disableGutters sx={{ height: `${layout.headerHeight}px`, justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            component="a"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
            sx={{
              fontWeight: 800,
              textDecoration: 'none',
              color: 'text.primary',
              cursor: 'pointer',
              letterSpacing: '-0.02em',
            }}
          >
            Adnans Work
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
            {navLinks.map((link) => (
              <Typography
                key={link.label}
                component="a"
                href={link.isRoute ? link.href : `/${link.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link);
                }}
                sx={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: 'text.secondary',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.5 }}>
            <ModeToggle />
            {/* <Button variant="contained" disableElevation onClick={() => handleNav({ href: '#contact' })}>
              Hire me
            </Button> */}
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <ModeToggle />
            <IconButton onClick={() => setOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, height: '100%', display: 'flex', flexDirection: 'column', p: 2, bgcolor: 'background.default' }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navLinks.map((link) => (
              <ListItemButton key={link.label} onClick={() => handleNav(link)}>
                <ListItemText primaryTypographyProps={{ fontWeight: 600 }} primary={link.label} />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ mt: 'auto', p: 1 }}>
            <Button fullWidth variant="contained" disableElevation onClick={() => handleNav({ href: '#contact' })}>
              Hire me →
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}
