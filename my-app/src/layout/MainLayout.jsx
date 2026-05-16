import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
const MainLayout = ({ children }) => {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box sx={{ flex: 1 }}>
        <Navbar />

        <Box sx={{ p: 3, bgcolor: "#f5f6fa", minHeight: "100vh" }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;