<<<<<<< HEAD
<<<<<<< HEAD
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
        
=======
=======
>>>>>>> 94515b4 (full backend)
import { useEffect, useState } from "react";
import { FaUsers, FaCalendarAlt, FaBuilding, FaUniversity } from "react-icons/fa";
import StatCard from "../ui/StatCard";
import { fetchPublicStats } from "../../api/client";

const Statistics = () => {
  const [stats, setStats] = useState({ members: 0, approvedEvents: 0, availableVenues: 0, clubRepresentatives: 0 });

  useEffect(() => {
    let active = true;
    fetchPublicStats().then((data) => {
      if (active) setStats(data);
    }).catch(() => {
      // Keep safe zero values when the API is unavailable.
    });
    return () => { active = false; };
  }, []);

  const statisticsData = [
    { id: "members", icon: <FaUsers />, number: stats.members.toLocaleString(), title: "Registered Members" },
    { id: "events", icon: <FaCalendarAlt />, number: stats.approvedEvents.toLocaleString(), title: "Approved Events" },
    { id: "venues", icon: <FaBuilding />, number: stats.availableVenues.toLocaleString(), title: "Available Venues" },
    { id: "clubs", icon: <FaUniversity />, number: stats.clubRepresentatives.toLocaleString(), title: "Club Representatives" },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900">Campus Statistics</h2>
          <p className="mt-4 text-gray-700">Live totals from the SUST event booking database.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {statisticsData.map((statistic) => (
            <StatCard key={statistic.id} icon={statistic.icon} number={statistic.number} title={statistic.title} />
          ))}
        </div>
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
      </div>
    </section>
  );
};

<<<<<<< HEAD
<<<<<<< HEAD
export default Statistics;
=======
export default Statistics;
>>>>>>> origin/master
=======
export default Statistics;
>>>>>>> 94515b4 (full backend)
