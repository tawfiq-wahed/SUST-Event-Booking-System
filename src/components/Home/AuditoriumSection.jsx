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