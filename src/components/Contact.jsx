import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  Link as MuiLink,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Section from './common/Section.jsx';

const initialForm = { name: '', email: '', subject: '', message: '' };

const darkFieldSx = {
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    bgcolor: 'custom.inkFieldBg',
    '& fieldset': { borderColor: 'custom.inkFieldBorder' },
    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.35)' },
    '&.Mui-focused fieldset': { borderColor: 'primary.main' },
  },
  '& .MuiInputLabel-root': { color: 'custom.inkTextSecondary' },
  '& .MuiInputLabel-root.Mui-focused': { color: 'primary.main' },
  '& .MuiFormHelperText-root': { color: '#FCA5A5' },
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please enter a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <Section id="contact" disableY sx={{ py: { xs: '64px', md: '96px' } }}>
      <Box sx={{ bgcolor: 'custom.inkBg', color: 'custom.inkText', borderRadius: 4, border: '1px solid', borderColor: 'custom.inkBorder', p: { xs: 3, sm: 5, md: 7 } }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={5}>
            <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
              Get in touch
            </Typography>
            <Typography variant="h3" sx={{ mt: 1, mb: 3, color: 'custom.inkText' }}>
              Let's work together
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: 'custom.inkTextSecondary' }}>
              I'm open to UI/UX and frontend engagements, short or long-term. Whether it's a
              landing page, a full product redesign, or a second pair of eyes on something you're
              building — let's talk.
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <EmailOutlinedIcon sx={{ color: 'primary.main' }} />
                <MuiLink href="mailto:hello@eliott.dev" underline="hover" sx={{ color: 'custom.inkText' }}>
                  hello@eliott.dev
                </MuiLink>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <LinkedInIcon sx={{ color: 'primary.main' }} />
                <MuiLink href="#" underline="hover" sx={{ color: 'custom.inkText' }}>
                  linkedin.com/in/eliott-dev
                </MuiLink>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <GitHubIcon sx={{ color: 'primary.main' }} />
                <MuiLink href="#" underline="hover" sx={{ color: 'custom.inkText' }}>
                  github.com/eliott-dev
                </MuiLink>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Name"
                    required
                    value={form.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    sx={darkFieldSx}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    sx={darkFieldSx}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Subject" value={form.subject} onChange={handleChange('subject')} sx={darkFieldSx} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    required
                    multiline
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                    sx={darkFieldSx}
                  />
                </Grid>
                <Grid item xs={12}>
                  {submitted && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                      Thanks — your message has been sent. I'll get back to you soon.
                    </Alert>
                  )}
                  <Button type="submit" variant="contained" size="large" disableElevation endIcon={<ArrowForwardIcon />}>
                    Send message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Section>
  );
}
