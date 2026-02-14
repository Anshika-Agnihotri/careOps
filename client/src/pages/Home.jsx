import DashboardCard from "../components/DashboardCard";
import { Users, Calendar, Stethoscope, FileText } from "lucide-react";
import{ useNavigate } from "react-router-dom";

function Home({ patients, appointments }) {
     const navigate=useNavigate();
  return (
   
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 px-10 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
          Healthcare Management <br />
          <span className="text-teal-600">Dashboard System</span>
        </h2>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl">
          CareOps is a modern healthcare management platform designed to
          efficiently manage patients, appointments, and medical records.
          It provides real-time insights and a clean dashboard experience
          for streamlined hospital operations.
        </p>

         <div className="mt-8 flex flex-col md:flex-row gap-4">

  <button
    onClick={() => navigate("/patients")}
    className="w-full md:w-auto bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition shadow-md hover:shadow-lg"
  >
    Manage Patients
  </button>

  <button
    onClick={() => navigate("/appointments")}
    className="w-full md:w-auto bg-white border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition"
  >
    View Appointments
  </button>

</div>

        {/* Dashboard Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

          <DashboardCard
            title="Total Patients"
            value={patients.length}
            icon={<Users size={32} className="text-teal-600" />}
          />

          <DashboardCard
            title="Appointments Today"
            value={
             appointments.filter(
             (a) =>
              a.date === new Date().toISOString().split("T")[0]
             ).length
            }
  icon={<Calendar size={32} className="text-blue-600" />}
/>

          <DashboardCard
            title="Doctors Available"
            value="18"
            icon={<Stethoscope size={32} className="text-emerald-600" />}
          />

          <DashboardCard
            title="Pending Reports"
            value="7"
            icon={<FileText size={32} className="text-rose-500" />}
          />

        </div>

      </div>
    </div>
  );
}

export default Home;