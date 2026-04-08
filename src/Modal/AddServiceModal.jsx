import React, { useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, Select, MenuItem, InputLabel, FormControl, FormHelperText, Typography, Box } from '@mui/material';
import api from "../api/axiosConfig";

const AddServiceModal = ({ open, handleClose, addNewService, shopId }) => {
    const [serviceName, setServiceName] = useState('');
    const [serviceRate, setServiceRate] = useState('');
    const [error, setError] = useState('');
    const [duration, setDuration] = useState('');

    const handleSubmit = async () => {
        setError('');

        if (!serviceName || !serviceRate || !duration) {
            setError('Please fill in all fields.');
            return;
        }

        try {
            const response = await api.post('/api/v1/services/addservice', {
                name: serviceName,
                rate: Number(serviceRate),    
                duration: Number(duration),   
                shopId: shopId,
            });

            if (response.status === 200) {
                addNewService(response.data);
                handleClose();
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data || 'An error occurred. Please try again.');
        }
    };

    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Add Service</DialogTitle>
            <DialogContent>
                {/* Service Name Dropdown */}
                <FormControl fullWidth sx={{ marginBottom: 2 }}>
                    <InputLabel>Service Name</InputLabel>
                    <Select
                        value={serviceName}
                        onChange={(e) => setServiceName(e.target.value)}
                        label="Service Name"
                    >
                        {/* Hardcoded MenuItems for Services */}
                        <MenuItem value="Haircut">Haircut</MenuItem>
                        <MenuItem value="Beard Trim">Beard Trim</MenuItem>
                        <MenuItem value="Shave">Shave</MenuItem>
                        <MenuItem value="Hair Coloring">Hair Coloring</MenuItem>
                        <MenuItem value="Facial">Facial</MenuItem>
                        <MenuItem value="Hair Treatment">Hair Treatment</MenuItem>
                        <MenuItem value="Massage">Massage</MenuItem>
                    </Select>
                    {error && !serviceName && (
                        <FormHelperText error>{error}</FormHelperText>
                    )}
                </FormControl>

                {/* Rate Input */}
                <TextField
                    label="Rate (₹)"
                    fullWidth
                    value={serviceRate}
                    onChange={(e) => setServiceRate(e.target.value)}
                    sx={{ marginBottom: 2 }}
                    error={error && !serviceRate}
                    helperText={error && !serviceRate && 'Please enter a valid rate.'}
                />

                <TextField
                    label="Duration (minutes)"
                    type="number"
                    fullWidth
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    sx={{ marginBottom: 2 }}
                />

                {/* Error Message */}
                {error && (
                    <Box sx={{ color: 'red', marginBottom: 2 }}>
                        <Typography variant="body2">{error}</Typography>
                    </Box>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} color="secondary">
                    Cancel
                </Button>
                <Button onClick={handleSubmit} color="primary">
                    Add Service
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddServiceModal;
