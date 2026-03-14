import { Box, TextField, Button } from "@mui/material";

function Topbar() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        p: 2,
        bgcolor: "white",
      }}
    >
      <TextField size="small" placeholder="Search medicines, records..." />

      <Button variant="contained">Scan New Prescription</Button>
    </Box>
  );
}

export default Topbar;