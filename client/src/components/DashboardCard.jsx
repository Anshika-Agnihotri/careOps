function DashboardCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-between">
      <div>
        <h3 className="text-slate-500 text-sm font-medium">
          {title}
        </h3>
        <p className="text-3xl font-bold text-slate-800 mt-2">
          {value}
        </p>
      </div>

      <div className="bg-slate-100 p-3 rounded-full">
        {icon}
      </div>
    </div>
  );
}

export default DashboardCard;