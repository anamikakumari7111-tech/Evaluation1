import React from "react";

function FleetCard({ fleet, onUpdateDriver, onToggleAvailability, onDelete }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <img
        src="https://via.placeholder.com/150"
        alt="vehicle"
        width="100%"
      />
      <p><strong>Reg No:</strong> {fleet.regNo}</p>
      <p><strong>Category:</strong> {fleet.category}</p>
      <p><strong>Driver:</strong> {fleet.driver}</p>
      <p><strong>Status:</strong> {fleet.status}</p>

      <button onClick={() => onUpdateDriver(fleet.id)}>Update Driver</button>
      <button onClick={() => onToggleAvailability(fleet.id)}>
        Toggle Availability
      </button>
      <button onClick={() => onDelete(fleet.id)}>Delete</button>
    </div>
  );
}

export default React.memo(FleetCard);
