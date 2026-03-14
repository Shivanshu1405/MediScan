import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import UserModel from "../models/UserModel";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = new UserModel(email, password);

    // demo credentials
    const demoEmail = "demo@mediscan.com";
    const demoPass = "123456";

    if (email === demoEmail && password === demoPass) {
      login(user);
      navigate("/dashboard");
      return;
    }

    if (!user.validateEmail()) {
      alert("Enter a valid email");
      return;
    }

    if (!user.validatePassword()) {
      alert("Password must be at least 6 characters");
      return;
    }

    // temporary access
    login(user);
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f5f9",
      }}
    >
      <Card sx={{ width: 380, p: 3, borderRadius: 3 }}>
        <CardContent>

          {/* TITLE */}
          <Typography variant="h4" align="center" color="primary" gutterBottom>
            MediScan
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{ mb: 2, color: "gray" }}
          >
            Smart Prescriptions. Made Simple.
          </Typography>

          {/* DEMO INFO */}
          <Typography
            variant="caption"
            align="center"
            display="block"
            sx={{ mb: 2 }}
          >
            Demo → demo@mediscan.com / 123456
          </Typography>

          {/* EMAIL */}
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BUTTON */}
          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            onClick={handleLogin}
          >
            Login
          </Button>

          {/* FOOTER */}
          <Typography align="center" sx={{ mt: 2 }}>
            Don’t have an account?{" "}
            <span style={{ color: "#1976d2", cursor: "pointer" }}>
              Register
            </span>
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;