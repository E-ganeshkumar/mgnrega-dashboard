import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [selectedState, setSelectedState] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/states/")
      .then(response => setStates(response.data))
      .catch(error => console.error("Error fetching states:", error));
  }, []);

  const handleStateChange = (e) => {
    const stateId = e.target.value;
    setSelectedState(stateId);

    axios.get(`http://127.0.0.1:8000/api/districts/?state=${stateId}`)
      .then(response => setDistricts(response.data))
      .catch(error => console.error("Error fetching districts:", error));
  };

  return (
    <div>
      <h1>MGNREGA Dashboard</h1>
      <select onChange={handleStateChange}>
        <option>Select State</option>
        {states.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <select>
        <option>Select District</option>
        {districts.map(d => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>
    </div>
  );
}

export default Dashboard;