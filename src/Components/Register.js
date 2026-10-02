import React from 'react';
import { Button, Box, Grid, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import StorefrontIcon from '@mui/icons-material/Storefront';

const formCardStyles = {
  textAlign: 'center',
  p: { xs: 3, md: 4 },
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  borderRadius: 3,
  boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
};

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm">
      <Box sx={formCardStyles}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
          Join Book My Salon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Choose how you want to use the platform.
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              onClick={() => navigate('/register/customer')}
              sx={{
                py: 3,
                flexDirection: 'column',
                gap: 1,
                borderWidth: 2,
                '&:hover': { borderWidth: 2, bgcolor: 'rgba(233, 69, 96, 0.05)' },
              }}
            >
              <PersonIcon sx={{ fontSize: 36 }} />
              I&apos;m a Customer
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              onClick={() => navigate('/register/barber')}
              sx={{ py: 3, flexDirection: 'column', gap: 1 }}
            >
              <StorefrontIcon sx={{ fontSize: 36 }} />
              I&apos;m a Salon / Barber
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default RegisterPage;
