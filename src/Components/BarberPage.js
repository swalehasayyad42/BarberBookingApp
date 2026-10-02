import React, { useState, useEffect } from 'react';
import {
  Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Card, CardContent, Box, Container, Paper,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import api from '../api/axiosConfig';
import AddServiceModal from '../Modal/AddServiceModal';
import AddBarberModal from '../Modal/AddBarberModal';

const dashboardPaper = {
  p: { xs: 2, md: 3 },
  borderRadius: 3,
  bgcolor: 'rgba(255, 255, 255, 0.97)',
  boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
};

const BarberPage = ({ user }) => {
    const [services, setServices] = useState([]);
    const [barbers, setBarbers] = useState([]);
    const [message, setMessage] = useState('');
    const [addServiceModal, setAddServiceModal] = useState(false);
    const [addBarberModal, setAddBarberModal] = useState(false);
    const [editingServiceId, setEditingServiceId] = useState(null);
    const [editedRate, setEditedRate] = useState('');

    const shopId = user?.shop?.id;

    useEffect(() => {
        if (!shopId) return;
        const fetchServices = async () => {
            try {
                const response = await api.get(`/api/v1/services/byshopid?shopId=${shopId}`);
                if (response.status === 200) {
                    setServices(response.data);
                } else if (response.status === 204) {
                    setMessage('No services yet. Click Add Service to create one.');
                }
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };
        fetchServices();
    }, [shopId]);

    useEffect(() => {
        if (!shopId) return;
        const fetchBarbers = async () => {
            try {
                const response = await api.get(`/api/v1/users/byshopid?shopId=${shopId}`);
                if (response.status === 200) {
                    setBarbers(response.data);
                } else if (response.status === 204) {
                    setMessage('No barbers found.');
                }
            } catch (error) {
                console.error('Error fetching barbers:', error);
            }
        };
        fetchBarbers();
    }, [shopId]);

    const handleSaveRate = async () => {
        try {
            const updatedServices = services.map(service =>
                service.id === editingServiceId ? { ...service, rate: editedRate } : service
            );
            setServices(updatedServices);
            await api.put(`/api/v1/services/${editingServiceId}`, { rate: editedRate });
            setEditingServiceId(null);
            setEditedRate('');
        } catch (error) {
            console.error('Error saving rate:', error);
        }
    };

    if (!shopId) {
        return (
            <Container maxWidth="md">
                <Paper sx={dashboardPaper}>
                    <Typography>Please log in as a salon owner to access the dashboard.</Typography>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg">
            <Paper sx={dashboardPaper}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            Salon Dashboard
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {user.shop?.shopName} — manage services and staff
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Button variant="outlined" color="primary" onClick={() => setAddServiceModal(true)}>
                            Add Service
                        </Button>
                        <Button variant="contained" color="secondary" onClick={() => setAddBarberModal(true)}>
                            Add Barber
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    <Box sx={{ flex: 1, minWidth: 280 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Services</Typography>
                        <TableContainer sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                            <Table size="small">
                                <TableHead>
                                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                                        <TableCell sx={{ fontWeight: 600 }}>Service</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }} align="right">Rate (₹)</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }} align="right">Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {services.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">{message}</TableCell>
                                        </TableRow>
                                    ) : (
                                        services.map((service) => (
                                            <TableRow key={service.id} hover>
                                                <TableCell>{service.name}</TableCell>
                                                <TableCell align="right">
                                                    {editingServiceId === service.id ? (
                                                        <input
                                                            type="number"
                                                            value={editedRate}
                                                            onChange={(e) => setEditedRate(e.target.value)}
                                                            style={{ width: 72, padding: 4, borderRadius: 4, border: '1px solid #ccc' }}
                                                        />
                                                    ) : (
                                                        service.rate
                                                    )}
                                                </TableCell>
                                                <TableCell align="right">
                                                    {editingServiceId === service.id ? (
                                                        <Button size="small" color="success" onClick={handleSaveRate} startIcon={<SaveIcon />}>
                                                            Save
                                                        </Button>
                                                    ) : (
                                                        <EditIcon
                                                            onClick={() => {
                                                                setEditingServiceId(service.id);
                                                                setEditedRate(service.rate);
                                                            }}
                                                            sx={{ cursor: 'pointer', color: 'primary.main' }}
                                                        />
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 280 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Barbers</Typography>
                        <Card variant="outlined" sx={{ maxHeight: 420, overflowY: 'auto' }}>
                            <CardContent>
                                {barbers.length === 0 ? (
                                    <Typography color="text.secondary">No barbers yet.</Typography>
                                ) : (
                                    barbers.map((barber) => (
                                        <Box key={barber.id} sx={{ py: 1.5, borderBottom: '1px solid', borderColor: 'divider', '&:last-child': { borderBottom: 0 } }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{barber.name}</Typography>
                                            {barber.expertise?.length > 0 && (
                                                <Typography variant="body2" color="text.secondary">
                                                    {barber.expertise.join(', ')}
                                                </Typography>
                                            )}
                                        </Box>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </Box>
                </Box>
            </Paper>

            {addServiceModal && (
                <AddServiceModal
                    open={addServiceModal}
                    handleClose={() => setAddServiceModal(false)}
                    addNewService={(s) => setServices((prev) => [...prev, s])}
                    shopId={shopId}
                />
            )}
            {addBarberModal && (
                <AddBarberModal
                    open={addBarberModal}
                    handleClose={() => setAddBarberModal(false)}
                    addNewBarber={(b) => setBarbers((prev) => [...prev, b])}
                    shopOwner={user}
                />
            )}
        </Container>
    );
};

export default BarberPage;
