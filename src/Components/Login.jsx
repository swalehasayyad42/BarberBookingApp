import React, { useState } from 'react';
import { TextField, Button, Box, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const LoginPage = ({ setIsLoggedIn, setUser }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        setError('');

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
                setError('An error occurred. Please try again.');
            }
        }
    };

    return (
        <Container maxWidth="xs" sx={{ paddingTop: 5 }}>
            <Box
                sx={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    padding: 3,
                    borderRadius: 2,
                }}
            >
                <Typography variant="h5" gutterBottom>
                    Login
                </Typography>

                {error && (
                    <Typography color="error" variant="body2" sx={{ marginBottom: 2 }}>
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
                />
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleLogin}
                    sx={{ marginTop: 2 }}
                >
                    Login
                </Button>
            </Box>
        </Container>
    );
};

export default LoginPage;
