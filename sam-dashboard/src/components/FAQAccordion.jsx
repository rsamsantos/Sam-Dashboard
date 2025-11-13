import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQAccordion() {
  return (
    <>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>dashboard </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>This dashboard</Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Yes.</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>Yes.</Typography>
        </AccordionDetails>
      </Accordion>
    </>
  );
}