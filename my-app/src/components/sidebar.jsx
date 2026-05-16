import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

const Sidebar = () => {
  const menu = [
    "Dashboard",
    "Products",
    "Favorites",
    "Inbox",
    "Order Lists",
    "Product Stock",
    "pricing",
    "calender",
    "To-Do",
    "Contact",
    "Invoice",
    "UI Elements",
    "Team",
    "Table",
    "Settings",
    "Logout",
  ];

  return (
    <Box sx={{ width: 240, height: "100vh", bgcolor: "#fff", p: 3,  }}>
      <Typography variant="h16" sx={{ mb: 2 }}>
        DashStack
      </Typography>

      <List>
        {menu.map((item, i) => (
          <ListItem
            key={i}
            sx={{
              bgcolor: item === "Dashboard" ? "#4f6af6" : "transparent",
              color: item === "Dashboard" ? "#fff" : "#000",
              borderRadius: 2,
              mb: 1,
            }}
          >
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;