import { useState } from "react";

function Sidebar({ setFleets }) {
  const [regNo, setRegNo] = useState("");
  const [category, setCategory] = useState("");
  const [driver, setDriver] = useState("");
  const [status, setStatus] = useState("");

  const handleAddFleet = () => {
    if (!regNo || !category || !driver || !status) {
      alert("All fields are required");
      return;
    }

    setFleets((prev) => [
      ...prev,
      {
        id: Date.now(),
        regNo,
        category,
        driver,
        status,
      },
    ]);

    setRegNo("");
    setCategory("");
    setDriver("");
    setStatus("");
  };

  return (
    <div>
      <h3>Add Fleet</h3>

      <input
        placeholder="Vehicle Reg No"
        value={regNo}
        onChange={(e) => setRegNo(e.target.value)}
      />

      <br />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option>Auto</option>
        <option>Car</option>
        <option>Truck</option>
        <option>Bus</option>
      </select>

      <br />

      <input
        placeholder="Driver Name"
        value={driver}
        onChange={(e) => setDriver(e.target.value)}
      />

      <br />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">Select Status</option>
        <option>Available</option>
        <option>Unavailable</option>
      </select>

      <br />

      <button onClick={handleAddFleet}>Add Fleet</button>
    </div>
  );
}

export default Sidebar;
