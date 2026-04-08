import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Button, Box, Grid, Typography } from "@mui/material";
import LoginPage from "./Components/Login";
import RegisterPage from "./Components/Register";
import BarberPage from "./Components/BarberPage";
import BarberRegistrationPage from "./Components/BarberRegistrationPage";
import CustomerRegistrationPage from "./Components/CustomerRegistrationPage";
import CustomerPage from "./Components/CustomerPage";
import Background from "./images/Background.webp";

// Landing Page component
function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundImage: `url(${Background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100%",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          background: "rgba(0, 0, 0, 0.6)",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxHeight: "100%",
          overflow: "hidden",
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            color: "#FFD700",
            fontWeight: "bold",
            fontSize: "2.5rem",
          }}
        >
          Book My Salon Appointment
        </Typography>
        <Typography
          variant="body1"
          gutterBottom
          sx={{
            color: "#e0e0e0",
            fontSize: "1.1rem",
            marginBottom: "20px",
          }}
        >
          Effortlessly book appointments with your favorite barbers and salons.
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          <Grid item>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#FFD700",
                color: "black",
                width: "250px",
                height: "50px",
                fontSize: "1.2rem",
                "&:hover": {
                  backgroundColor: "#FFC107",
                  boxShadow: "0 5px 15px rgba(255, 193, 7, 0.7)",
                  transform: "scale(1.05)",
                },
              }}
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          </Grid>

          <Grid item>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#FFD700",
                color: "black",
                width: "250px",
                height: "50px",
                fontSize: "1.2rem",
                "&:hover": {
                  backgroundColor: "#FFC107",
                  boxShadow: "0 5px 15px rgba(255, 193, 7, 0.7)",
                  transform: "scale(1.05)",
                },
              }}
              onClick={() => navigate("/register")}
            >
              Register
            </Button>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({});

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={<LoginPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
      />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/barber-dashboard" element={<BarberPage user={user} />} />
      <Route
        path="/customer-dashboard"
        element={<CustomerPage user={user} />}
      />
      <Route
        path="/register/barber"
        element={
          <BarberRegistrationPage setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
        }
      />
      <Route
        path="/register/customer"
        element={
          <CustomerRegistrationPage
            setIsLoggedIn={setIsLoggedIn}
            setUser={setUser}
          />
        }
      />
    </Routes>
  );
}

export default App;