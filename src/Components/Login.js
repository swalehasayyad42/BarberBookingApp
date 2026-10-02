import React, { useState } from 'react';
import { TextField, Button, Box, Container, Typography, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const formCardStyles = {
  p: { xs: 3, md: 4 },
  borderRadius: 3,
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
};

const LoginPage = ({ setIsLoggedIn, setUser }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async () => {
        setError('');
        if (!username || !password) {
            setError('Please enter username and password.');
            return;
        }
        setLoading(true);

        try {
            const response = await api.post('/api/v1/auth/login', {
                userName: username,
                password: password
            });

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
            } else {
                setError('Cannot reach server. Check your connection or try again later.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={formCardStyles}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                    Welcome back
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Sign in to manage your salon or book appointments.
                </Typography>

                {error && (
                    <Typography color="error" variant="body2" sx={{ mb: 2 }}>
                        {error}
                    </Typography>
                )}

                <TextField
                    label="Username"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                />
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                />
                <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    onClick={handleLogin}
                    disabled={loading}
                    sx={{ mt: 2, py: 1.5 }}
                >
                    {loading ? 'Signing in…' : 'Login'}
                </Button>
                <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                    Don&apos;t have an account?{' '}
                    <Link component="button" variant="body2" onClick={() => navigate('/register')}>
                        Create one
                    </Link>
                </Typography>
            </Box>
        </Container>
    );
};

export default LoginPage;
