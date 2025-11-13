import React from "react";
import { List, ListItem, ListItemAvatar, ListItemText, Avatar } from "@mui/material";

const users = [
  { name: "Alice", role: "Designer" },
  { name: "Bob", role: "Backend Developer" },
  { name: "Charlie", role: "Project Manager" },
];

export default function UserList() {
  return (
    <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper", margin: "auto" }}>
      {users.map((user, index) => (
        <ListItem key={index}>
          <ListItemAvatar>
            <Avatar>{user.name[0]}</Avatar>
          </ListItemAvatar>
          <ListItemText primary={user.name} secondary={user.role} />
        </ListItem>
      ))}
    </List>
  );
}