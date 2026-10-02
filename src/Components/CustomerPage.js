import React, { useState, useEffect } from 'react';
import {
  TextField, Button, Card, CardContent, MenuItem, Box, Typography, Container, Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import api from '../api/axiosConfig';

const dashboardPaper = {
  p: { xs: 2, md: 3 },
  borderRadius: 3,
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
};

const CustomerPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [barbers, setBarbers] = useState([]);

  useEffect(() => {
    const fetchShops = async () => {
      if (searchQuery.length >= 3) {
        try {
          const response = await api.get(`/api/v1/shops/byshopname?shopName=${searchQuery}`);
          if (response.status === 200) {
            setSearchResults(response.data);
          } else if (response.status === 204) {
            setSearchResults([]);
          }
        } catch (error) {
          console.error('Error fetching shops:', error);
        }
      } else {
        setSearchResults([]);
      }
    };

    fetchShops();
  }, [searchQuery]);

  useEffect(() => {
    const fetchBarbers = async () => {
      if (selectedOption) {
        try {
          const response = await api.get(`/api/v1/users/byshopid?shopId=${selectedOption.id}`);
          if (response.status === 200) {
            setBarbers(response.data);
          } else if (response.status === 204) {
            setBarbers([]);
          }
        } catch (error) {
          console.error('Error fetching barbers:', error);
        }
      }
    };

    fetchBarbers();
  }, [selectedOption]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setSelectedOption(null);
  };

  const handleSelectOption = (option) => {
    setSelectedOption(option);
    setSearchResults([]);
    setSearchQuery(option.shopName);
  };

  const checkAvailability = (barberId) => {
    console.log(`Checking availability for barber ID: ${barberId}`);
  };

  return (
    <Container maxWidth="md">
      <Paper sx={dashboardPaper}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
          Find a Salon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Search by shop name to browse barbers and check availability.
        </Typography>

        <Box sx={{ position: 'relative' }}>
          <TextField
            label="Search by shop name"
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Type at least 3 characters…"
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
            }}
          />
          {searchResults.length > 0 && (
            <Paper
              sx={{
                position: 'absolute',
                width: '100%',
                zIndex: 10,
                mt: 0.5,
                maxHeight: 200,
                overflowY: 'auto',
              }}
              elevation={4}
            >
              {searchResults.map((result) => (
                <MenuItem key={result.id} onClick={() => handleSelectOption(result)}>
                  {result.shopName}
                </MenuItem>
              ))}
            </Paper>
          )}
        </Box>

        {selectedOption && (
          <Box mt={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Barbers at {selectedOption.shopName}
            </Typography>
            {barbers.length === 0 ? (
              <Typography color="text.secondary">No barbers available for this shop yet.</Typography>
            ) : (
              barbers.map((barber) => (
                <Card key={barber.id} sx={{ mb: 2, border: '1px solid', borderColor: 'divider' }}>
                  <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{barber.name}</Typography>
                      {barber.expertise?.length > 0 && (
                        <Typography variant="body2" color="text.secondary">
                          {barber.expertise.join(', ')}
                        </Typography>
                      )}
                    </Box>
                    <Button variant="contained" color="secondary" onClick={() => checkAvailability(barber.id)}>
                      Check Availability
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default CustomerPage;
