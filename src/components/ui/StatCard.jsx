const StatCard = ({ icon, number, title }) => {
  return (
    <div className="rounded-2xl bg-gray-100 p-6 text-center shadow-md transition-all duration-300  hover:-translate-y-1 hover:shadow-xl hover:bg-white">
      <div className="mb-4 flex justify-center text-5xl text-green-800 ">
        {icon}
      </div>

      <h3 className="text-3xl font-bold text-green-900">
        {number}
      </h3>

      <p className="mt-2 text-gray-900">
        {title}
      </p>
    </div>
  );
};

export default StatCard;