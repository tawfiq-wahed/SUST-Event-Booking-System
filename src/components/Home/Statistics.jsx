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
      </div>
    </section>
  );
};

export default Statistics;
