import { useState } from "react";
import { Trash2, Pencil } from "lucide-react";

function Appointments({ appointments, setAppointments }) {

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    status: "Scheduled",
  });

  const [editId, setEditId] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // input change handle
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // add / update appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      const updatedAppointments = appointments.map((item) =>
        item.id === editId ? { ...item, ...formData } : item
      );
      setAppointments(updatedAppointments);
      setEditId(null);
    } else {
      const newAppointment = {
        id: Date.now(),   // unique id
        ...formData,
      };
      setAppointments([...appointments, newAppointment]);
    }

    // reset form
    setFormData({
      patient: "",
      doctor: "",
      date: "",
      status: "Scheduled",
    });

    // success message show
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  // delete
  const handleDelete = (id) => {
    const updated = appointments.filter((item) => item.id !== id);
    setAppointments(updated);
  };

  // edit
  const handleEdit = (appointment) => {
    const { id, ...rest } = appointment;
    setFormData(rest);
    setEditId(id);
  };

  return (
    <div>

      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        Appointments Management
      </h2>

      {/* success message */}
      {showSuccess && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
          Appointment saved successfully
        </div>
      )}

      {/* form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-10">

        <h3 className="text-xl font-semibold mb-4">
          {editId ? "Edit Appointment" : "Add New Appointment"}
        </h3>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            type="text"
            name="patient"
            placeholder="Patient Name"
            value={formData.patient}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="doctor"
            placeholder="Doctor Name"
            value={formData.doctor}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="p-3 border rounded-lg"
          >
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <button
            type="submit"
            className="md:col-span-2 bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition"
          >
            {editId ? "Update Appointment" : "Add Appointment"}
          </button>

        </form>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl shadow-md overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Patient</th>
              <th className="p-4">Doctor</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>

            {/* empty state */}
            {appointments.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-8 text-slate-400">
                  No appointments added yet
                </td>
              </tr>
            )}

            {appointments.map((appointment) => (

              <tr key={appointment.id} className="border-t hover:bg-slate-50">

                <td className="p-4">{appointment.patient}</td>
                <td className="p-4">{appointment.doctor}</td>

                <td className="p-4">
                  {new Date(appointment.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      appointment.status === "Scheduled"
                        ? "bg-yellow-100 text-yellow-700"
                        : appointment.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </td>

                <td className="p-4 flex items-center">

                  <Pencil
                    size={18}
                    className="text-blue-600 cursor-pointer hover:text-blue-800 mr-3"
                    onClick={() => handleEdit(appointment)}
                  />

                  <Trash2
                    size={18}
                    className="text-red-600 cursor-pointer hover:text-red-800"
                    onClick={() => handleDelete(appointment.id)}
                  />

                </td>

              </tr>

            ))}

          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Appointments;