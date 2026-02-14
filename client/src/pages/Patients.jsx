import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

function Patients({patients, setPatients}) {
 
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    condition: "",
    status: "Active",
  });

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDelete = (id) => {
    const updatedPatients = patients.filter(
      (patient) => patient.id !== id
    );
    setPatients(updatedPatients);
  };

  const handleEdit = (patient) => {
    setFormData(patient);
    setEditId(patient.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      const updatedPatients = patients.map((patient) =>
        patient.id === editId
          ? { ...formData, id: editId }
          : patient
      );

      setPatients(updatedPatients);
      setEditId(null);
    } else {
      const newPatient = {
        id: patients.length + 1,
        ...formData,
      };

      setPatients([...patients, newPatient]);
    }

    setFormData({
      name: "",
      age: "",
      condition: "",
      status: "Active",
    });
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        Patients Management
      </h2>

      {/* Add / Edit Form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-10">
        <h3 className="text-xl font-semibold mb-4">
          {editId ? "Edit Patient" : "Add New Patient"}
        </h3>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="text"
            name="condition"
            placeholder="Condition"
            value={formData.condition}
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
            <option value="Active">Active</option>
            <option value="Critical">Critical</option>
          </select>

          <button
            type="submit"
            className="col-span-2 bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition"
          >
            {editId ? "Update Patient" : "Add Patient"}
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Age</th>
              <th className="p-4">Condition</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border-t hover:bg-slate-50">
                <td className="p-4">{patient.name}</td>
                <td className="p-4">{patient.age}</td>
                <td className="p-4">{patient.condition}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      patient.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {patient.status}
                  </span>
                </td>
                <td className="p-4 flex space-x-4">
                  <Pencil
                    size={18}
                    className="text-blue-600 cursor-pointer hover:text-blue-800"
                    onClick={() => handleEdit(patient)}
                  />
                  <Trash2
                    size={18}
                    className="text-red-600 cursor-pointer hover:text-red-800"
                    onClick={() => handleDelete(patient.id)}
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

export default Patients;