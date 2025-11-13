import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

const columns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "name", headerName: "Name", width: 150 },
  { field: "role", headerName: "Role", width: 200 },
];

const rows = [
  { id: 1, name: "Alice", role: "UI Designer" },
  { id: 2, name: "Bob", role: "Backend Developer" },
  { id: 3, name: "Charlie", role: "Project Manager" },
  { id: 4, name: "David", role: "QA Engineer" },
];

export default function UserTable() {
  return (
    <div style={{ height: 300, width: "80%", margin: "auto" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={2}
        rowsPerPageOptions={[2, 4]}
        checkboxSelection
      />
    </div>
  );
}