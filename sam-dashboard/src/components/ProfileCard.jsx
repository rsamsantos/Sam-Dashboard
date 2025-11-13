import React from "react";
import { Card, CardContent, CardMedia, Typography, Button, CardActions } from "@mui/material";

export default function ProfileCard() {
  return (
    <Card sx={{ maxWidth: 345, margin: "auto" }}>
      <CardMedia
        component="img"
        height="140"
        image="https://via.placeholder.com/300x140"
        alt="Profile"
      />
      <CardContent>
        <Typography gutterBottom variant="h5">
          Sam Santos
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Full Stack Developer passionate about creating clean, user-friendly applications.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Follow</Button>
        <Button size="small">Message</Button>
      </CardActions>
    </Card>
  );
}