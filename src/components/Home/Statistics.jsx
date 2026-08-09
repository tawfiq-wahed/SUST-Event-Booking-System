import {
  FaUsers,
  FaCalendarAlt,
  FaBuilding,
  FaUniversity,
} from "react-icons/fa";
import StatCard from "../ui/StatCard";



const statisticsData = [
  {
    id: 1,
    icon: <FaUsers />,
    number: "12,000+",
    title: "Students",
  },
  {
    id: 2,
    icon: <FaCalendarAlt />,
    number: "12+",
    title: "Spots",
  },
  {
    id: 3,
    icon: <FaBuilding />,
    number: "2+",
    title: "Auditoriums",
  },
  {
    id: 4,
    icon: <FaUniversity />,
    number: "30+",
    title: "Student Clubs",
  },
];

const Statistics = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Campus Statistics
          </h2>

          <p className="mt-4 text-gray-700">
            A quick overview of our university's event ecosystem.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {statisticsData.map((statistic) => (
            <StatCard
              key={statistic.id}
              icon={statistic.icon}
              number={statistic.number}
              title={statistic.title}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Statistics;