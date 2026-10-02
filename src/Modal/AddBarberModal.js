import React, { useState } from 'react';

import { Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField, Select, MenuItem, InputLabel, FormControl, Typography, Box as MuiBox, Chip } from '@mui/material';

import api from "../api/axiosConfig";




export default function AddBarberModal({ open, handleClose, addNewBarber, shopOwner }) {

    const [name, setName] = useState('');

    const [contact, setContact] = useState('');

    const [expertise, setExpertise] = useState([]);

    const [error, setError] = useState('');




    const handleSubmit = async () => {

        setError('');

        const requestBody = {

            name: name,

            contact: contact,

            userName: null,

            password: null,

            shopName: shopOwner.shop.shopName,

            gstNo: shopOwner.shop.gstNo,

            role: "barber",

            expertise: expertise,

        };

        try {

            const response = await api.post('/api/v1/auth/register',

                requestBody

            );




            if (response.status === 200) {

                const data = response.data;

                addNewBarber(data);

                handleClose();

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




    const handleExpertiseChange = (event) => {

        const { target: { value } } = event;

        setExpertise(value);

    };




    return (

        <Dialog open={open} onClose={handleClose}>

            <DialogTitle>Add Barber</DialogTitle>

            <DialogContent>

                <TextField

                    label="Barber Name"

                    variant="outlined"

                    fullWidth

                    margin="normal"

                    value={name}

                    onChange={(e) => setName(e.target.value)}

                />

                <TextField

                    label="Contact Number"

                    variant="outlined"

                    fullWidth

                    margin="normal"

                    value={contact}

                    onChange={(e) => setContact(e.target.value)}

                />

                <Typography variant="h6" gutterBottom style={{ fontWeight: 'bold' }}>

                    Expertise

                </Typography>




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

                {error && (

                    <Typography color="error" variant="body2" sx={{ mt: 2 }}>

                        {error}

                    </Typography>

                )}

            </DialogContent>




            <DialogActions>

                <Button onClick={handleClose} color="secondary">

                    Cancel

                </Button>

                <Button onClick={handleSubmit} color="primary">

                    Add Barber

                </Button>

            </DialogActions>

        </Dialog>

    );

}