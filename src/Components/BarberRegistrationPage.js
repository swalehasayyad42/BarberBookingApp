import React, { useState } from 'react';
import { TextField, Button, Box, Container, Typography, Select, MenuItem, InputLabel, FormControl, Chip, Box as MuiBox } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AccountCircle, Phone, Shop, GppGood, LocalAtm } from '@mui/icons-material';

const formCardStyles = {
  p: { xs: 3, md: 4 },
  borderRadius: 3,
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
};

const BarberRegistrationPage = ({ setIsLoggedIn, setUser }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [shopName, setShopName] = useState('');
  const [gstNo, setGSTNo] = useState('');
  const [error, setError] = useState('');
  const [expertise, setExpertise] = useState([]);
  const navigate = useNavigate();

  const handleBarberRegister = async () => {
    setError('');
    const requestBody = {
      name: name,
      contact: contact,
      userName: userName,
      password: password,
      shopName: shopName,
      gstNo: gstNo,
      role: "barber",
      expertise: expertise, 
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

  const handleExpertiseChange = (event) => {
    const { target: { value } } = event;
    setExpertise(value);
  };

  return (
    <Container maxWidth="sm">
      <Box sx={formCardStyles}>
        <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 700 }}>
          Register as Salon / Barber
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
        <TextField
          label="Shop Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          InputProps={{
            startAdornment: (
              <Shop sx={{ color: 'gray' }} />
            ),
          }}
        />
        <TextField
          label="GST No"
          variant="outlined"
          fullWidth
          margin="normal"
          value={gstNo}
          onChange={(e) => setGSTNo(e.target.value)}
          InputProps={{
            startAdornment: (
              <LocalAtm sx={{ color: 'gray' }} />
            ),
          }}
        />
        <FormControl fullWidth margin="normal">
          <InputLabel>Expertise</InputLabel>
          <Select
            multiple
            value={expertise}
            onChange={handleExpertiseChange}
            label="Expertise"
            renderValue={(selected) => (
              <MuiBox sx={{ display: 'flex', flexWrap: 'wrap' }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} sx={{ margin: 0.5 }} />
                ))}
              </MuiBox>
            )}
          >
            <MenuItem value="Haircut">Haircut</MenuItem>
            <MenuItem value="Beard Trim">Beard Trim</MenuItem>
            <MenuItem value="Shave">Shave</MenuItem>
            <MenuItem value="Hair Coloring">Hair Coloring</MenuItem>
            <MenuItem value="Facial">Facial</MenuItem>
            <MenuItem value="Hair Treatment">Hair Treatment</MenuItem>
            <MenuItem value="Massage">Massage</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          onClick={handleBarberRegister}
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

export default BarberRegistrationPage;
