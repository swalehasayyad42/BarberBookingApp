import React, { useState } from "react";
import { Button, TextField, Box, Typography } from "@mui/material";

function ProfilePage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  const handleSubmit = () => {
    // Send the user data to the backend (create user profile)
    fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, contact }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert("Profile created successfully!");
        } else {
          alert("Something went wrong, please try again.");
        }
      });
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ textAlign: "center", fontWeight: "bold" }}>
        Complete Your Profile
      </Typography>
      <TextField
        label="Full Name"
        variant="outlined"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        sx={{ marginBottom: 2 }}
      />
      <TextField
        label="Contact Number"
        variant="outlined"
        fullWidth
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        sx={{ marginBottom: 2 }}
      />
      <Button variant="contained" fullWidth onClick={handleSubmit}>
        Register
      </Button>
    </Box>
  );
}

export default ProfilePage;
