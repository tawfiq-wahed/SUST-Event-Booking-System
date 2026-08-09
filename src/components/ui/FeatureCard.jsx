const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="rounded-2xl bg-gray-100 p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl text-green-800">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-semibold text-green-900">
        {title}
      </h3>

      <p className="leading-7 text-gray-800">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;