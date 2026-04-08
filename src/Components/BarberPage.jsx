import React, { useState, useEffect } from 'react';
import {
    Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    Button, Card, CardContent, Box, IconButton
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import SpaIcon from '@mui/icons-material/Spa';
import PersonIcon from '@mui/icons-material/Person';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import api from '../api/axiosConfig';
import AddServiceModal from '../Modal/AddServiceModal';
import AddBarberModal from '../Modal/AddBarberModal';
import AvailabilityModal from '../Modal/AvailabilityModal';
import {
    Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';

const BarberPage = ({ user }) => {
    const [services, setServices] = useState([]);
    const [barbers, setBarbers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [collection, setCollection] = useState({ appointments: 0, amount: 0 });
    const [availabilityMap, setAvailabilityMap] = useState({});
    const [message, setMessage] = useState();
    const [addServiceModal, setAddServiceModal] = useState(false);
    const [addBarberModal, setAddBarberModal] = useState(false);
    const [availabilityModal, setAvailabilityModal] = useState(false);
    const [selectedBarber, setSelectedBarber] = useState(null);
    const [editingServiceId, setEditingServiceId] = useState(null);
    const [editedRate, setEditedRate] = useState('');
    const [collectionModal, setCollectionModal] = useState(false);
    const [barberCollection, setBarberCollection] = useState([]);

    const calculateBarberCollection = () => {
        const today = new Date().toISOString().split('T')[0];

        const result = {};

        bookings.forEach(b => {
            const bookingDate = new Date(b.startTime).toISOString().split('T')[0];

            if (b.status === 'COMPLETED' && bookingDate === today) {
                if (!result[b.barberId]) {
                    result[b.barberId] = {
                        barberName: b.barberName,
                        appointments: 0,
                        amount: 0
                    };
                }

                result[b.barberId].appointments += 1;
                result[b.barberId].amount += (b.totalAmount || 0);
            }
        });

        setBarberCollection(Object.values(result));
    };

    // 🟢 Fetch services
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await api.get(`/api/v1/services/byshopid?shopId=${user.shop.id}`);
                if (res.status === 200) setServices(res.data);
                else setMessage("No services available. Add a service.");
            } catch (err) {
                console.error("Error fetching services:", err);
            }
        };
        fetchServices();
    }, [user.shop.id]);

    // 🟢 Fetch barbers
    useEffect(() => {
        const fetchBarbers = async () => {
            try {
                const res = await api.get(`/api/v1/users/byshopid?shopId=${user.shop.id}`);
                if (res.status === 200) setBarbers(res.data);
                else setMessage("No barbers found.");
            } catch (err) {
                console.error("Error fetching barbers:", err);
            }
        };
        fetchBarbers();
    }, [user.shop.id]);

    // 🟢 Fetch availability for barbers
    useEffect(() => {
        const fetchAvailability = async () => {
            const map = {};
            for (let barber of barbers) {
                try {
                    const res = await api.get(`/api/v1/availability/barber/${barber.id}`);
                    if (res.status === 200) map[barber.id] = res.data;
                } catch (err) { console.log("No availability for barber", barber.id); }
            }
            setAvailabilityMap(map);
        };
        if (barbers.length > 0) fetchAvailability();
    }, [barbers]);

    // 🟢 Fetch bookings

    const fetchBookingsWithCustomers = async () => {
        try {
            const today = new Date().toISOString().split('T')[0];
            const res = await api.get(`/api/v1/bookings/byShopAndDate/${user.shop.id}?date=${today}`);

            if (res.status === 200) {
                setBookings(res.data); // ✅ already contains customer info
            } else {
                setBookings([]);
            }
        } catch (err) {
            console.error("Error fetching bookings:", err);
        }
    };

    useEffect(() => {
        if (barbers.length > 0) {
            fetchBookingsWithCustomers();
        }
    }, [barbers]);

    // 🟢 Daily collection
    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];

        const todayBookings = bookings.filter(b => {
            const bookingDate = new Date(b.startTime).toISOString().split('T')[0];
            return b.status === 'COMPLETED' && bookingDate === today;
        });

        const totalAmount = todayBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

        setCollection({
            appointments: todayBookings.length,
            amount: totalAmount
        });
    }, [bookings]);

    // 🟢 Mark booking completed
    const markBookingCompleted = async (bookingId) => {
        try {
            await api.put(`/api/v1/bookings/${bookingId}`, { status: 'COMPLETED' });

            // 🔥 instant UI update
            setBookings(prev =>
                prev.map(b =>
                    b.id === bookingId ? { ...b, status: 'COMPLETED' } : b
                )
            );

        } catch (err) {
            console.error("Error marking completed:", err);
        }
    };

    // 🟢 Modals
    const handleAddService = () => setAddServiceModal(true);
    const handleAddBarber = () => setAddBarberModal(true);
    const handleAvailabilityClick = (barber = null) => {
        setSelectedBarber(barber);
        setAvailabilityModal(true);
    };
    const addNewService = (service) => setServices([...services, service]);
    const addNewBarber = (barber) => setBarbers([...barbers, barber]);

    // 🟢 Edit service rate
    const handleEditRate = (serviceId, currentRate) => {
        setEditingServiceId(serviceId);
        setEditedRate(currentRate);
    };
    const handleSaveRate = async () => {
        try {
            await api.put(`/api/v1/services/${editingServiceId}`, { rate: Number(editedRate) });
            setServices(services.map(s => s.id === editingServiceId ? { ...s, rate: Number(editedRate) } : s));
            setEditingServiceId(null);
            setEditedRate('');
        } catch (err) { console.error('Error saving rate:', err); }
    };

    const handleDeleteService = async (serviceId) => {
        try {
            await api.delete(`/api/v1/services/${serviceId}`);
            setServices(services.filter(s => s.id !== serviceId));
        } catch (err) { console.error('Error deleting service:', err); }
    };

    const handleDeleteBarber = async (barberId) => {
        try {
            await api.delete(`/api/v1/users/barber/${barberId}`);
            setBarbers(barbers.filter(b => b.id !== barberId));
        } catch (err) { console.error('Error deleting barber:', err); }
    };

    // 🕒 Convert to 12-hour format
    const formatTimeTo12h = (time) => {
        if (!time) return '';

        const [hours, minutes] = time.split(':').map(Number);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const h = hours % 12 || 12;

        return `${h}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    };

    return (
        <Box sx={{ padding: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                <Button variant="contained" color="secondary" onClick={() => {
                    calculateBarberCollection();
                    setCollectionModal(true);
                }}>
                    Show Collection of the Day
                </Button>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                {/* Services Section */}
                <Box sx={{ flex: 1, minWidth: '300px' }}>
                    <Card sx={{ padding: 2, borderRadius: '8px', boxShadow: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <ContentCutIcon />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}> Services</Typography>
                            <Button variant="contained" color="primary" onClick={handleAddService}>Add Service</Button>
                        </Box>
                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Service</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Rate (₹)</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {services.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">{message}</TableCell>
                                        </TableRow>
                                    ) : services.map(s => (
                                        <TableRow key={s.id}>
                                            <TableCell>{s.name}</TableCell>
                                            <TableCell align="right">
                                                {editingServiceId === s.id ? (
                                                    <input
                                                        type="number"
                                                        value={editedRate}
                                                        onChange={e => setEditedRate(e.target.value)}
                                                        style={{ width: '70px' }}
                                                    />
                                                ) : s.rate}
                                            </TableCell>
                                            <TableCell align="right">
                                                {editingServiceId === s.id ? (
                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        onClick={handleSaveRate}
                                                        startIcon={<SaveIcon />}
                                                    >Save</Button>
                                                ) : (
                                                    <IconButton onClick={() => handleEditRate(s.id, s.rate)}>
                                                        <EditIcon />
                                                    </IconButton>
                                                )}
                                                <IconButton color="error" onClick={() => handleDeleteService(s.id)}>
                                                    <DeleteIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Box>

                {/* Barbers Section */}
                <Box sx={{ flex: 1, minWidth: '250px' }}>
                    <Card sx={{ padding: 2, borderRadius: '8px', boxShadow: 3, maxHeight: '70vh', overflowY: 'auto' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <PersonIcon />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}> Barbers</Typography>
                            <Button variant="contained" color="primary" onClick={handleAddBarber}>Add Barber</Button>
                        </Box>
                        {barbers.length === 0 ? <Typography>No barbers</Typography> : barbers.map(b => (
                            <Card key={b.id} sx={{ padding: 1, mb: 1 }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body1">{b.name}</Typography>
                                        <Button size="small" color="error" variant="outlined" onClick={() => handleDeleteBarber(b.id)}>Delete</Button>
                                    </Box>
                                    <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                                        <StarIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                                        {b.expertise?.join(', ')}
                                    </Typography>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                                        {availabilityMap[b.id] ? (
                                            <Typography variant="body2">
                                                <AccessTimeIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                                                {formatTimeTo12h(availabilityMap[b.id].fromTime)} - {formatTimeTo12h(availabilityMap[b.id].toTime)}
                                            </Typography>
                                        ) : (
                                            <Typography variant="body2" sx={{ color: 'gray' }}>No availability</Typography>
                                        )}
                                        <Button size="small" variant="outlined" onClick={() => handleAvailabilityClick(b)}>Set Availability</Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        ))}
                    </Card>
                </Box>

                {/* Bookings Section */}
                <Box sx={{ mt: 4, width: '100%' }}>
                    <Card sx={{ padding: 2, borderRadius: '8px', boxShadow: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <SpaIcon />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Today's Bookings</Typography>
                            <Typography variant="body2">
                                Appointments Done: {collection.appointments} | Total Amount: ₹{collection.amount}
                            </Typography>
                        </Box>
                        <TableContainer component={Paper} sx={{ width: '100%' }}>
                            <Table sx={{ minWidth: 650 }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Time</TableCell>
                                        <TableCell>Barber</TableCell>
                                        <TableCell>Customer</TableCell>
                                        <TableCell>Services</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {bookings.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={6} align="center">No bookings yet.</TableCell>
                                        </TableRow>
                                    ) : bookings.map(b => (
                                        <TableRow key={b.id}>
                                            <TableCell>{formatTime12h(b.startTime)}</TableCell>
                                            <TableCell>{barbers.find(barber => barber.id === b.barberId)?.name || b.barberId}</TableCell>
                                            <TableCell>{b?.customer?.name}</TableCell>
                                            <TableCell>{b.services?.map(s => s.name).join(', ')}</TableCell>
                                            <TableCell>{b.status}</TableCell>
                                            <TableCell>
                                                {!['COMPLETED', 'CANCELLED'].includes(b.status?.toUpperCase()) && (
                                                    <Button
                                                        size="small"
                                                        variant="contained"
                                                        onClick={() => markBookingCompleted(b.id)}
                                                    >
                                                        Mark Completed
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Box>
            </Box>

            {/* Modals */}
            {addServiceModal && <AddServiceModal open={addServiceModal} handleClose={() => setAddServiceModal(false)} addNewService={addNewService} shopId={user.shop.id} />}
            {addBarberModal && <AddBarberModal open={addBarberModal} handleClose={() => setAddBarberModal(false)} addNewBarber={addNewBarber} shopOwner={user} />}
            {availabilityModal && selectedBarber && <AvailabilityModal open={availabilityModal} handleClose={() => setAvailabilityModal(false)} barber={selectedBarber} refreshAvailability={() => setBarbers([...barbers])} />}
            <Dialog open={collectionModal} onClose={() => setCollectionModal(false)} fullWidth>
                <DialogTitle>Barber-wise Collection (Today)</DialogTitle>

                <DialogContent>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Barber</TableCell>
                                <TableCell align="center">Appointments</TableCell>
                                <TableCell align="right">Amount (₹)</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {barberCollection.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} align="center">
                                        No completed bookings today
                                    </TableCell>
                                </TableRow>
                            ) : (
                                barberCollection.map((b, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{b.barberName}</TableCell>
                                        <TableCell align="center">{b.appointments}</TableCell>
                                        <TableCell align="right">₹{b.amount}</TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                    <Box sx={{ mt: 2, textAlign: 'right' }}>
                        <Typography variant="subtitle1">
                            Total Appointments: {barberCollection.reduce((sum, b) => sum + b.appointments, 0)}
                        </Typography>
                        <Typography variant="subtitle1">
                            Total Amount: ₹{barberCollection.reduce((sum, b) => sum + b.amount, 0)}
                        </Typography>
                    </Box>
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setCollectionModal(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>

    );
};

export default BarberPage;