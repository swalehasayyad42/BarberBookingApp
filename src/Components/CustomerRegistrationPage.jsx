import React, { useState } from 'react';
import { TextField, Button, Box, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AccountCircle, Phone, GppGood } from '@mui/icons-material';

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
    <Container maxWidth="sm" sx={{ paddingTop: 5 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 30%, rgba(255, 224, 178, 0.8) 100%)',
          padding: 3,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 'bold', color: '#333' }}>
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
          color="primary"
          fullWidth
          onClick={handleCustomerRegister}
          sx={{
            marginTop: 2,
            padding: '12px 0',
            borderRadius: 2,
            '&:hover': {
              backgroundColor: '#3a8d3f',
            },
          }}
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
