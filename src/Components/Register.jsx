import React, { useState } from 'react';
import { Button, Box, Grid, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'customer') {
      navigate('/register/customer');
    } else if (selectedRole === 'barber') {
      navigate('/register/barber');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ paddingTop: 5 }}>
      <Box sx={{ textAlign: 'center', padding: 3, background: 'rgba(255, 255, 255, 0.8)', borderRadius: 2 }}>
        <Typography variant="h5" gutterBottom>
          Who Am I?
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          <Grid item>
            <Box
              onClick={() => handleRoleSelection('customer')}
              sx={{
                padding: 3,
                width: 200,
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: 3,
                '&:hover': { transform: 'scale(1.05)' }
              }}
            >
              <Typography variant="h6">Customer</Typography>
              <Typography variant="body2">Book salon services</Typography>
            </Box>
          </Grid>

          <Grid item>
            <Box
              onClick={() => handleRoleSelection('barber')}
              sx={{
                padding: 3,
                width: 200,
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: 3,
                '&:hover': { transform: 'scale(1.05)' }
              }}
            >
              <Typography variant="h6">Barber</Typography>
              <Typography variant="body2">Manage your shop</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default RegisterPage;
