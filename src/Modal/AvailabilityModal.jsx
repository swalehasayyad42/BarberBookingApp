import React, { useState } from "react";
import { Modal, Box, Typography, TextField, Button } from "@mui/material";
import api from "../api/axiosConfig";

const AvailabilityModal = ({ open, handleClose, barber, refreshAvailability }) => {
    const [fromTime, setFromTime] = useState("");
    const [toTime, setToTime] = useState("");

    const handleSave = async () => {
        try {
            await api.post("/api/v1/availability", {
                barberId: barber.id,
                shopId: barber.shop?.id,
                fromTime,
                toTime,
            });

            refreshAvailability();
            handleClose();
        } catch (err) {
            console.error(err);
            alert("Error saving availability");
        }
    };

    const formatTo12Hour = (time) => {
        if (!time) return "";

        const [hours, minutes] = time.split(":");
        let h = parseInt(hours);
        const ampm = h >= 12 ? "PM" : "AM";

        h = h % 12 || 12;

        return `${h}:${minutes} ${ampm}`;
    };

    return (
        <Modal open={open} onClose={handleClose}>
            <Box
                sx={{
                    width: 300,
                    background: "white",
                    padding: 3,
                    margin: "100px auto",
                    borderRadius: 2,
                }}
            >
                <Typography variant="h6">Set Availability</Typography>

                <TextField
                    label="From"
                    type="time"
                    fullWidth
                    margin="normal"
                    value={fromTime}
                    onChange={(e) => setFromTime(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />

                <TextField
                    label="To"
                    type="time"
                    fullWidth
                    margin="normal"
                    value={toTime}
                    onChange={(e) => setToTime(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />

                <Button
                    variant="contained"
                    fullWidth
                    sx={{ marginTop: 2 }}
                    onClick={handleSave}
                >
                    Save
                </Button>
            </Box>
        </Modal>
    );
};

export default AvailabilityModal;