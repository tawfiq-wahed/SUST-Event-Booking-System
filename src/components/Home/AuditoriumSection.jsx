<<<<<<< HEAD
<<<<<<< HEAD
import auditoriumData from "../../data/auditoriumData";
import AuditoriumCard from "../ui/AuditoriumCard";

const AuditoriumSection = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-green-900">
            Our Venues
          </span>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Find the Perfect Auditorium or Ground
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-700">
            Explore our university venues and find the right space for your
            next event.
          </p>
        </div>

        {/* Auditorium Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {auditoriumData.map((auditorium) => (
            <AuditoriumCard
              key={auditorium.id}
              auditorium={auditorium}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AuditoriumSection;
=======
=======
>>>>>>> 94515b4 (full backend)
import { useEffect, useState } from "react";
import AuditoriumCard from "../ui/AuditoriumCard";
import { fetchVenues, getErrorMessage } from "../../api/client";

const AuditoriumSection = () => {
  const [venues, setVenues] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetchVenues().then((data) => active && setVenues(data)).catch((err) => active && setError(getErrorMessage(err)));
    return () => { active = false; };
  }, []);
  return <section className="bg-white py-24"><div className="mx-auto max-w-7xl px-6">
    <div className="mb-12 text-center"><span className="text-sm font-semibold uppercase tracking-widest text-green-900">Our Venues</span><h2 className="mt-3 text-4xl font-bold text-gray-900">Find the Perfect Auditorium or Ground</h2><p className="mx-auto mt-4 max-w-2xl text-gray-700">Explore university venues and find the right space for your next event.</p></div>
    {error && <p className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{venues.map((venue) => <AuditoriumCard key={venue.id} auditorium={venue}/>)}</div>
  </div></section>;
};
export default AuditoriumSection;
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
