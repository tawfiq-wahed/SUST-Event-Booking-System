import {
  FaCalendarAlt,
  FaBuilding,
  FaBell,
  FaUsers,
  FaChartLine,
  FaBolt,
} from "react-icons/fa";
import FeatureCard from "../ui/FeatureCard";



const featuresData = [
  {
    id: 1,
    icon: <FaCalendarAlt />,
    title: "Event Management",
    description:
      "Create, organize, and manage university events with an intuitive interface.",
  },
  {
    id: 2,
    icon: <FaBuilding />,
    title: "Auditorium Booking",
    description:
      "Book auditoriums online and monitor booking availability in real time.",
  },
  {
    id: 3,
    icon: <FaBell />,
    title: "Instant Notifications",
    description:
      "Receive timely updates about event approvals, bookings, and announcements.",
  },
  {
    id: 4,
    icon: <FaUsers />,
    title: "Club Collaboration",
    description:
      "Enable student clubs to coordinate events and manage their activities efficiently.",
  },
  {
    id: 5,
    icon: <FaChartLine />,
    title: "Analytics Dashboard",
    description:
      "Visualize booking trends and event participation through interactive reports.",
  },
  {
    id: 6,
    icon: <FaBolt />,
    title: "Fast Approval",
    description:
      "Simplify approval workflows for administrators and auditorium managers.",
  },
];

const Features = () => {
  return (
    
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-green-800">
            Features
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Everything You Need to Manage University Events
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            Our platform provides students, clubs, and administrators with all
            the essential tools to organize events and manage auditorium
            bookings efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuresData.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Features;