import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Layout from './Components/Layout';
import Navbar from './Components/Navbar';
import HomePage from './Components/HomePage';
import LoginPage from './Components/Login';
import RegisterPage from './Components/Register';
import BarberPage from './Components/BarberPage';
import BarberRegistrationPage from './Components/BarberRegistrationPage';
import CustomerRegistrationPage from './Components/CustomerRegistrationPage';
import CustomerPage from './Components/CustomerPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser({});
    navigate('/');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} user={user} />
        <Box
          component="main"
          sx={{
            flex: 1,
            overflowY: 'auto',
            py: { xs: 2, md: 3 },
          }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/login"
              element={<LoginPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
            />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/barber-dashboard" element={<BarberPage user={user} />} />
            <Route path="/customer-dashboard" element={<CustomerPage user={user} />} />
            <Route
              path="/register/barber"
              element={
                <BarberRegistrationPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
              }
            />
            <Route
              path="/register/customer"
              element={
                <CustomerRegistrationPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
              }
            />
          </Routes>
        </Box>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
