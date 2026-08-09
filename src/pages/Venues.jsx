
import auditoriumData from "../data/auditoriumData";
import AuditoriumCard from "../components/ui/AuditoriumCard";

const Venues = () => {
  return (
    <main>
      {/* ==================== PAGE HEADER ==================== */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-green-900">
              Venues
            </span>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              University Auditoriums
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-700">
              Explore available auditoriums and venues for university
              events, workshops, seminars, conferences, and other activities.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== AUDITORIUM SECTION ==================== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">

          {/* Section Header */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900">
              Available Venues
            </h2>

            <p className="mt-2 text-gray-600">
              Choose the right auditorium for your event.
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
    </main>
  );
};

export default Venues;

