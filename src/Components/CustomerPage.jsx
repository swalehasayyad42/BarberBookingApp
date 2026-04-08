import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Card,
  CardContent,
  MenuItem,
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import api from '../api/axiosConfig';

const CustomerPage = ({ user }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedShop, setSelectedShop] = useState(null);

  const [barbers, setBarbers] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);

  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [availability, setAvailability] = useState(null);
  const [myBookings, setMyBookings] = useState([]);

  // 🔍 Search shops
  useEffect(() => {
    const fetchShops = async () => {
      if (searchQuery.length >= 3) {
        try {
          const res = await api.get(`/api/v1/shops/byshopname?shopName=${searchQuery}`);
          setSearchResults(res.status === 200 ? res.data : []);
        } catch (err) {
          console.error(err);
        }
      } else setSearchResults([]);
    };
    fetchShops();
  }, [searchQuery]);

  // 👨‍🔧 Fetch barbers
  useEffect(() => {
    if (!selectedShop) return;
    const fetchBarbers = async () => {
      try {
        const res = await api.get(`/api/v1/users/byshopid?shopId=${selectedShop.id}`);
        setBarbers(res.status === 200 ? res.data : []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBarbers();
  }, [selectedShop]);

  // ✂️ Fetch services
  useEffect(() => {
    if (!selectedShop) return;
    const fetchServices = async () => {
      try {
        const res = await api.get(`/api/v1/services/byshopid?shopId=${selectedShop.id}`);
        setServices(res.status === 200 ? res.data : []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchServices();
  }, [selectedShop]);

  const fetchMyBookings = async () => {
    try {
      const res = await api.get(`/api/v1/bookings/myBookings/${user.id}`);
      setMyBookings(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    try {
      await api.put(`/api/v1/bookings/cancel/${bookingId}`);

      fetchMyBookings(); // refresh UI

      // ✅ ALSO refresh barber bookings (important)
      if (selectedBarber) {
        const today = new Date().toISOString().split('T')[0];
        const res = await api.get(`/api/v1/bookings/byBarberAndDate/${selectedBarber.id}?date=${today}`);
        setBookings(res.data || []);
      }

    } catch (err) {
      console.error(err);
    }
  };

  const canCancel = (startTime) => {
    const bookingTime = new Date(startTime);
    const now = new Date();
    const diff = (bookingTime - now) / (1000 * 60); // minutes
    return diff > 60;
  };

  // 🪟 Open modal
  const openServiceModal = async (barber) => {
    setSelectedBarber(barber);
    setSelectedServices([]);
    setAvailableSlots([]);
    setSelectedSlot(null);

    // fetch bookings
    try {
      const today = new Date().toISOString().split('T')[0];
      const bookingRes = await api.get(`/api/v1/bookings/byBarberAndDate/${barber.id}?date=${today}`);
      setBookings(bookingRes.data || []);
    } catch (err) {
      console.error(err);
    }

    // fetch availability
    try {
      const availRes = await api.get(`/api/v1/availability/barber/${barber.id}`);
      setAvailability(availRes.data);
    } catch (err) {
      console.error(err);
    }

    setServiceModalOpen(true);
  };

  // ⏱ Total duration
  const getTotalDuration = () => {
    return selectedServices.reduce((total, id) => {
      const service = services.find(s => s.id === id);
      return total + (service?.duration || 0);
    }, 0);
  };

  // 🟢 Calculate available slots in 12-hour format with booked slots disabled
  const calculateSlots = () => {
    if (!availability) return;

    const totalDuration = getTotalDuration();
    const fromTime = availability.fromTime;
    const toTime = availability.toTime;

    const today = new Date().toISOString().split('T')[0];
    const now = new Date();

    const slots = [];
    let [startH, startM] = fromTime.split(':').map(Number);
    let [endH, endM] = toTime.split(':').map(Number);

    let startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const formatAMPM = (hours, minutes) => {
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h = hours % 12 || 12;
      return `${h.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    };

    while (startMinutes + totalDuration <= endMinutes) {

      // 🔥 Skip past slots (ONLY for today)
      if (startMinutes < currentMinutes) {
        startMinutes += 15;
        continue;
      }

      const slotStart = startMinutes;
      const slotEnd = startMinutes + totalDuration;

      const overlap = bookings.some(b => {
        if (b.status === "CANCELLED") return false;

        const bookingStart =
          new Date(b.startTime).getHours() * 60 +
          new Date(b.startTime).getMinutes();

        const bookingEnd =
          new Date(b.endTime).getHours() * 60 +
          new Date(b.endTime).getMinutes();

        return slotStart < bookingEnd && slotEnd > bookingStart;
      });

      const hours = Math.floor(slotStart / 60);
      const minutes = slotStart % 60;

      slots.push({
        time: formatAMPM(hours, minutes),
        isBooked: overlap
      });

      startMinutes += 15;
    }

    setAvailableSlots(slots);
  };

  // 📅 Book slot
  const handleBooking = async () => {
    if (!selectedSlot) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const startDateTime = `${today}T${new Date(`1970-01-01 ${selectedSlot}`).toTimeString().slice(0, 5)}:00`;

      await api.post("/api/v1/bookings/create", {
        shopId: selectedShop.id,
        barberId: selectedBarber.id,
        customerId: user.id,
        serviceIds: selectedServices,
        startTime: startDateTime
      });

      // ✅ CLOSE MODAL
      setServiceModalOpen(false);

      // ✅ REFRESH BOOKINGS
      fetchMyBookings();

      // ✅ OPTIONAL: refresh barber slots data also
      if (selectedBarber) {
        const today = new Date().toISOString().split('T')[0];
        const res = await api.get(`/api/v1/bookings/byBarberAndDate/${selectedBarber.id}?date=${today}`);
        setBookings(res.data || []);
      }

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" mb={4}>Customer Dashboard</Typography>

      {/* 🔍 Search */}
      <Box sx={{ position: 'relative' }}>
        <TextField
          label="Search by shop name"
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchResults.length > 0 && (
          <Box sx={{ position: 'absolute', width: '100%', background: 'white', boxShadow: 2, zIndex: 10 }}>
            {searchResults.map((shop) => (
              <MenuItem key={shop.id} onClick={() => {
                setSelectedShop(shop);
                setSearchQuery(shop.shopName);
                setSearchResults([]);
              }}>
                {shop.shopName}
              </MenuItem>
            ))}
          </Box>
        )}
      </Box>

      {/* 👨‍🔧 Barbers */}
      {selectedShop && (
        <Box mt={4}>
          <Typography variant="h6">Barbers in {selectedShop.shopName}</Typography>
          {barbers.length === 0 ? (
            <Typography>No barbers available</Typography>
          ) : (
            barbers.map(barber => (
              <Card key={barber.id} sx={{ mt: 2 }}>
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h6">{barber.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{barber.expertise?.join(", ")}</Typography>
                  </Box>
                  <Button variant="contained" onClick={() => openServiceModal(barber)}>Select Services</Button>
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      )}

      <Box mt={5}>
        <Typography variant="h5">📅 My Bookings</Typography>

        {myBookings.length === 0 ? (
          <Typography>No bookings yet</Typography>
        ) : (
          [...myBookings]
            .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
            .map(b => (
              <Card key={b.id} sx={{ mt: 2 }}>
                <CardContent>
                  <Typography><b>Shop:</b> {b.shopName}</Typography>
                  <Typography><b>Barber:</b> {b.barberName}</Typography>

                  <Typography>
                    <b>Time:</b> {new Date(b.startTime).toLocaleString()}
                  </Typography>

                  <Typography>
                    <b>Services:</b> {b.services?.map(s => s.name).join(', ')}
                  </Typography>

                  <Typography><b>Status:</b> {b.status}</Typography>

                  {/* Cancel Button */}
                  {b.status === 'PENDING' && canCancel(b.startTime) && (
                    <Button
                      variant="contained"
                      color="error"
                      sx={{ mt: 1 }}
                      onClick={() => cancelBooking(b.id)}
                    >
                      Cancel Booking
                    </Button>
                  )}

                  {b.status === 'PENDING' && !canCancel(b.startTime) && (
                    <Typography color="error">
                      Cannot cancel within 60 minutes
                    </Typography>
                  )}
                </CardContent>
              </Card>
            ))
        )}
      </Box>

      {/* 🪟 Modal */}
      <Dialog open={serviceModalOpen} onClose={() => setServiceModalOpen(false)} fullWidth>
        <DialogTitle>Select Services for {selectedBarber?.name}</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            SelectProps={{
              multiple: true,
              value: selectedServices,
              onChange: (e) => setSelectedServices(e.target.value),
              renderValue: (selected) => selected.map(id => services.find(s => s.id === id)?.name).join(", ")
            }}
          >
            {services.map(service => (
              <MenuItem key={service.id} value={service.id}>
                {service.name} (₹{service.rate} • {service.duration} min)
              </MenuItem>
            ))}
          </TextField>

          <Typography mt={2}>⏱ Total Duration: {getTotalDuration()} mins</Typography>

          {/* Slots */}
          {availableSlots.length > 0 && (
            <Box mt={2}>
              <Typography variant="subtitle1">Slots:</Typography>
              {availableSlots.map(slot => (
                <Button
                  key={slot.time}
                  sx={{ m: 0.5 }}
                  variant={selectedSlot === slot.time ? "contained" : "outlined"}
                  color={slot.isBooked ? "secondary" : selectedSlot === slot.time ? "success" : "primary"}
                  disabled={slot.isBooked} // booked slots disabled
                  onClick={() => !slot.isBooked && setSelectedSlot(slot.time)} // ✅ select slot
                >
                  {slot.time}
                </Button>
              ))}
              {selectedSlot && <Typography mt={1} color="green">Selected Slot: {selectedSlot}</Typography>}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setServiceModalOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={selectedServices.length === 0}
            onClick={calculateSlots}
          >
            📅 Calculate Slots
          </Button>
          <Button
            variant="contained"
            color="success"
            disabled={!selectedSlot}
            onClick={handleBooking}
          >
            ✅ Book Slot
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CustomerPage;