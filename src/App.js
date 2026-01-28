import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contacts from "./pages/Contacts";

function App() {
  const [page, setPage] = useState("login"); // default page

  const renderPage = () => {
    if (page === "login")
      return (
        <Login
          goToRegister={() => setPage("register")}
          goToContacts={() => setPage("contacts")}
        />
      );
    if (page === "register")
      return (
        <Register
          goToLogin={() => setPage("login")}
          goToContacts={() => setPage("contacts")}
        />
      );
    if (page === "contacts")
      return <Contacts goToLogin={() => setPage("login")} />;
  };

  return <div>{renderPage()}</div>;
}

export default App;
