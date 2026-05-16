import { AppBar, Toolbar, InputBase, Box, Avatar } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#fff", boxShadow: "none" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <InputBase
          placeholder="Search"
          sx={{
            bgcolor: "#f1f1f1",
            px: 2,
            py: 0.5,
            borderRadius: 2,
            width: 250,
          }}
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;