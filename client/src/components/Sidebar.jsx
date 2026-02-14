import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-teal-600 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">CareOps</h1>

      <div className="flex flex-col space-y-4">
        <Link to="/" className="hover:bg-teal-700 p-2 rounded">
          Dashboard
        </Link>
        <Link to="/patients" className="hover:bg-teal-700 p-2 rounded">
          Patients
        </Link>
        <Link to="/appointments" className="hover:bg-teal-700 p-2 rounded">
          Appointments
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;