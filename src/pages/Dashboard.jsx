import MainLayout from "../components/layout/MainLayout";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
} from "@mui/material";

import {
  Medication,
  Psychology,
  Folder,
  UploadFile,
} from "@mui/icons-material";

function Dashboard() {
    const { user } = useContext(AuthContext);

// temporary dummy data (replace later with API)
const stats = {
  medications: 10,
  suggestions: 2,
  records: 142,
};
  return (
    <MainLayout>
      <Box sx={{ p: 2 }}>

        {/* HEADER */}
        <Typography variant="h4" sx={{ mb: 2 }}>
          Welcome back, {user?.email ?? 'Guest'} 👋 
        </Typography>

        {/* STATS */}
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Medication color="primary" />
                <Typography variant="h6">Active Medications</Typography>
                <Typography variant="h4">{stats.medications}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Psychology color="primary" />
                <Typography variant="h6">AI Suggestions</Typography>
                <Typography variant="h4">{stats.suggestions} Available</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Folder color="primary" />
                <Typography variant="h6">Total Records</Typography>
                <Typography variant="h4">{stats.records}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* UPLOAD SECTION */}
        <Card sx={{ mt: 3 }}>
          <CardContent sx={{ textAlign: "center" }}>
            <UploadFile sx={{ fontSize: 40, mb: 1 }} color="primary" />
            <Typography variant="h6">Upload or Scan Prescription</Typography>

            <Button variant="contained" sx={{ mt: 2 }}>
              Browse Files
            </Button>
          </CardContent>
        </Card>

      </Box>
    </MainLayout>
  );
}

export default Dashboard;