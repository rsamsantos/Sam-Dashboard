import React from "react";
import { ThemeProvider, Container, Typography, Divider } from "@mui/material";
import theme from "./theme";
import ProfileCard from "./components/ProfileCard";
import UserList from "./components/UserList";
import AvatarBadge from "./components/AvatarBadge";
import UserTable from "./components/UserTable";
import FAQAccordion from "./components/FAQAccordion";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Container sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="h4" color="primary" gutterBottom>
          My Dashboard
        </Typography>

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">Profile Card</Typography>
        <ProfileCard />

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">User List with Avatars</Typography>
        <UserList />

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">Avatar with Badge</Typography>
        <AvatarBadge />

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">User Table</Typography>
        <UserTable />

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">FAQs</Typography>
        <FAQAccordion />
      </Container>
    </ThemeProvider>
  );
}
