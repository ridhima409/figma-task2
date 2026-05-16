import { Grid, Typography, Box } from "@mui/material";
import RevenueChart from "../components/RevenueChart";
import StatCard from "../components/StatCard";

const Dashboard = () => {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Dashboard
      </Typography>

      <Box sx={{ bgcolor: "#fff", p: 3, borderRadius: 3, mb: 3 }}>
        <Typography variant="h6">Revenue</Typography>
        <RevenueChart />
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={4}>
          <StatCard title="Customers" value="34,249" />
        </Grid>

        <Grid item xs={4}>
          <StatCard title="Featured Product" value="$89.00" />
        </Grid>

        <Grid item xs={4}>
          <StatCard title="Sales Analytics" value="↑ Growth" />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
