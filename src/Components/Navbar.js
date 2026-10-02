import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import ContentCutIcon from '@mui/icons-material/ContentCut';

const Navbar = ({ isLoggedIn, onLogout, user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'rgba(26, 26, 46, 0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          <ContentCutIcon sx={{ color: 'secondary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
            Book My Salon
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {isLoggedIn && user?.name && (
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mr: 1 }}>
              Hi, {user.name}
            </Typography>
          )}
          {!isLoggedIn && !isHome && (
            <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          )}
          {!isLoggedIn && (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>Login</Button>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onClick={() => navigate('/register')}
              >
                Sign Up
              </Button>
            </>
          )}
          {isLoggedIn && (
            <Button
              variant="outlined"
              size="small"
              onClick={onLogout}
              sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}
            >
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
