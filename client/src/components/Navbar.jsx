function Navbar() {
  return (
    <div className="bg-teal-600 text-white px-10 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">CareOps</h1>
      <div className="space-x-6">
        <button className="hover:text-gray-200">Home</button>
        <button className="hover:text-gray-200">Patients</button>
        <button className="hover:text-gray-200">Appointments</button>
      </div>
    </div>
  );
}

export default Navbar;