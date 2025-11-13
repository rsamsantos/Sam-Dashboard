import React from "react";
import { Badge, Avatar } from "@mui/material";
import MailIcon from "@mui/icons-material/Mail";

export default function AvatarBadge() {
  return (
    <Badge badgeContent={4} color="secondary">
      <Avatar alt="John Doe" src="https://via.placeholder.com/40" />
    </Badge>
  );
}
