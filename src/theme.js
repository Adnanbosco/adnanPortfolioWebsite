import { createTheme, alpha } from '@mui/material/styles';

/*
  Brand tokens — identical in both light and dark mode.
  Only neutral surface/text colors adapt between modes (required for contrast/readability);
  the accent palette itself never changes.
*/
export const brand = {
  primary: '#F1600F', // warm orange accent
  primaryDark: '#C94A08',
  primaryLight: '#FF8A42',
  ink: '#121212', // near-black used for the alternating "highlight" cards/sections
};

const HEADER_HEIGHT = 76;
const CONTAINER_MAX_WIDTH = 1280;
const CONTAINER_PADDING_X = { xs: 20, sm: 24, md: 32 };
const SECTION_PADDING_Y = { xs: 64, md: 96 };

export const layout = {
  headerHeight: HEADER_HEIGHT,
  containerMaxWidth: CONTAINER_MAX_WIDTH,
  containerPaddingX: CONTAINER_PADDING_X,
  sectionPaddingY: SECTION_PADDING_Y,
};

const lightPalette = {
  mode: 'light',
  primary: { main: brand.primary, dark: brand.primaryDark, light: brand.primaryLight, contrastText: '#ffffff' },
  secondary: { main: brand.ink },
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#141414',
    secondary: '#63636B',
  },
  divider: 'rgba(20,20,20,0.09)',
};

const darkPalette = {
  mode: 'dark',
  primary: { main: brand.primary, dark: brand.primaryDark, light: brand.primaryLight, contrastText: '#ffffff' },
  secondary: { main: '#EDEDED' },
  background: {
    default: '#0A0A0B',
    paper: '#151517',
  },
  text: {
    primary: '#F3F3F3',
    secondary: '#9C9CA5',
  },
  divider: 'rgba(255,255,255,0.1)',
};

// Extra tokens not part of MUI's default palette shape, consumed via theme.custom.*
function buildCustomTokens(mode) {
  const isDark = mode === 'dark';
  return {
    sectionAlt: isDark ? '#111113' : '#F7F6F3', // alternating section background
    chipBg: isDark ? alpha(brand.primary, 0.16) : alpha(brand.primary, 0.09),
    chipText: isDark ? brand.primaryLight : brand.primaryDark,
    cardBorder: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(20,20,20,0.09)',
    cardHoverShadow: isDark
      ? '0 20px 45px -20px rgba(0,0,0,0.7)'
      : '0 20px 40px -20px rgba(20,20,20,0.14)',
    heroGlowShadow: isDark
      ? '0 30px 70px -20px rgba(241,96,15,0.4)'
      : '0 30px 60px -20px rgba(241,96,15,0.3)',
    availableBg: isDark ? alpha(brand.primary, 0.16) : alpha(brand.primary, 0.08),
    navBgScrolled: isDark ? 'rgba(10,10,11,0.82)' : 'rgba(255,255,255,0.85)',
    navBorderScrolled: isDark ? 'rgba(255,255,255,0.09)' : 'rgba(20,20,20,0.08)',
    // The "ink" accent card/section — used for the alternating dark highlight
    // (middle skills card, middle testimonial, the contact panel). Stays
    // near-black in both modes so it always reads as "the accent surface".
    inkBg: isDark ? '#000000' : brand.ink,
    inkBorder: isDark ? alpha(brand.primary, 0.35) : 'transparent',
    inkText: '#FFFFFF',
    inkTextSecondary: 'rgba(255,255,255,0.65)',
    inkFieldBg: 'rgba(255,255,255,0.06)',
    inkFieldBorder: 'rgba(255,255,255,0.18)',
    star: '#F1600F',
  };
}

export default function createAppTheme(mode) {
  const palette = mode === 'dark' ? darkPalette : lightPalette;
  const customTokens = buildCustomTokens(mode);

  const theme = createTheme({
    palette: { ...palette, custom: customTokens },
    custom: customTokens,
    layout,
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.03em' },
      h2: { fontWeight: 800, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      overline: { fontWeight: 700, letterSpacing: '0.14em' },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    shape: {
      borderRadius: 14,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: palette.background.default,
            transition: 'background-color 0.25s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingLeft: 22,
            paddingRight: 22,
            paddingTop: 10,
            paddingBottom: 10,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });

  return theme;
}
