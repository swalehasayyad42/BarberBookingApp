import React, { useState } from 'react';
import { TextField, Button, Box, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AccountCircle, Phone, GppGood } from '@mui/icons-material';

const formCardStyles = {
  p: { xs: 3, md: 4 },
  borderRadius: 3,
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
};

const CustomerRegistrationPage = ({ setIsLoggedIn, setUser }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleCustomerRegister = async () => {
    const requestBody = {
      name: name,
      contact: contact,
      userName: userName,
      password: password,
      shopName: null,
      gstNo: null,
      role: "customer",
      expertise: null,
    };
    try {
      const response = await api.post('/api/v1/auth/register',
        requestBody
      );

      if (response.status === 200) {
        const data = response.data;
        setIsLoggedIn(true);
        setUser(data);

        if (data.role === 'customer') {
          navigate('/customer-dashboard');
        } else if (data.role === 'barber') {
          navigate('/barber-dashboard');
        }
      }
    } catch (err) {
      console.error(err);
      if (err.response) {
        setError(err.response.data || 'An error occurred. Please try again.');
        alert(err.response.data);
      } else {
        setError('An error occurred. Please try again.');
      }
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={formCardStyles}>
        <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 700 }}>
          Register as Customer
        </Typography>
        <TextField
          label="Full Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="User Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          InputProps={{
            startAdornment: (
              <AccountCircle sx={{ color: 'gray' }} />
            ),
          }}
        />
        <TextField
          label="Password"
          variant="outlined"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          InputProps={{
            startAdornment: (
              <GppGood sx={{ color: 'gray' }} />
            ),
          }}
        />
        <TextField
          label="Contact Number"
          variant="outlined"
          fullWidth
          margin="normal"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          InputProps={{
            startAdornment: (
              <Phone sx={{ color: 'gray' }} />
            ),
          }}
        />
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          onClick={handleCustomerRegister}
          sx={{ mt: 2, py: 1.5 }}
        >
          Register
        </Button>
        {error && (
          <Typography color="error" variant="body2" align="center" sx={{ marginTop: 2 }}>
            {error}
          </Typography>
        )}
      </Box>
    </Container>
  );
};

export default CustomerRegistrationPage;
