import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";

function App() {
  // Patients state with localStorage
  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem("patients");
    return savedPatients ? JSON.parse(savedPatients) : [];
  });

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  // Appointments state with localStorage
  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = localStorage.getItem("appointments");
    return savedAppointments ? JSON.parse(savedAppointments) : [];
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-slate-50 min-h-screen p-8">
        <Routes>
          <Route
            path="/"
            element={
              <Home 
                patients={patients}
                appointments={appointments} 
              />
            }
          />
          <Route
            path="/patients"
            element={
              <Patients
                patients={patients}
                setPatients={setPatients}
              />
            }
          />
          <Route
            path="/appointments"
            element={
              <Appointments
                appointments={appointments}
                setAppointments={setAppointments}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;