import { Box, Typography, List, ListItemButton, ListItemText } from "@mui/material";
import { Dashboard, Description, CameraAlt, LocalPharmacy, Settings } from "@mui/icons-material";

function Sidebar() {
  return (
    <Box sx={{ width: 240, bgcolor: "white", p: 2, height: "100vh" }}>
      <Typography variant="h5" color="primary" sx={{ mb: 3 }}>
        MediScan
      </Typography>

      <List>

        <ListItemButton selected>
          <Dashboard sx={{ mr: 1 }} />
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton>
          <Description sx={{ mr: 1 }} />
          <ListItemText primary="Health Records" />
        </ListItemButton>

        <ListItemButton>
          <CameraAlt sx={{ mr: 1 }} />
          <ListItemText primary="Scan Prescription" />
        </ListItemButton>

        <ListItemButton>
          <LocalPharmacy sx={{ mr: 1 }} />
          <ListItemText primary="Medication Guidance" />
        </ListItemButton>

        <ListItemButton>
          <Settings sx={{ mr: 1 }} />
          <ListItemText primary="Settings" />
        </ListItemButton>

      </List>
    </Box>
  );
}

export default Sidebar;