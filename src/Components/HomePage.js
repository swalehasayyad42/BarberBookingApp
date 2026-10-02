import React from 'react';
import { Box, Button, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ContentCutIcon from '@mui/icons-material/ContentCut';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <Box
        sx={{
          textAlign: 'center',
          p: { xs: 3, md: 5 },
          borderRadius: 3,
          bgcolor: 'rgba(255, 255, 255, 0.95)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <ContentCutIcon sx={{ fontSize: 56, color: 'secondary.main', mb: 2 }} />
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ color: 'primary.main', fontSize: { xs: '2rem', md: '2.75rem' } }}
        >
          Book My Salon
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'text.secondary', mb: 4, fontSize: '1.1rem', lineHeight: 1.7 }}
        >
          Effortlessly book appointments with your favorite barbers and salons.
          Manage services, staff, and customers in one place.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            fullWidth
            onClick={() => navigate('/login')}
            sx={{ py: 1.5, fontSize: '1.1rem' }}
          >
            Login
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            fullWidth
            onClick={() => navigate('/register')}
            sx={{ py: 1.5, fontSize: '1.1rem', borderWidth: 2, '&:hover': { borderWidth: 2 } }}
          >
            Create Account
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default HomePage;
