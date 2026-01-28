import React from "react";

function Contacts({ goToLogin }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>My Contacts</h2>
      <ul>
        <li>John Doe - 09123456789</li>
        <li>Jane Smith - 09987654321</li>
      </ul>
      <button onClick={goToLogin} style={{ marginTop: "10px" }}>Logout</button>
    </div>
  );
}

export default Contacts;


