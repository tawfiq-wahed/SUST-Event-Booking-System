
import { useParams } from "react-router-dom";
import auditoriumData from "../data/auditoriumData";

const VenueDetails = () => {
  const { venueId } = useParams();

  const auditorium = auditoriumData.find(
    (item) => String(item.id) === String(venueId)
  );

  if (!auditorium) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Venue Not Found
          </h1>

          <p className="mt-3 text-gray-700">
            The auditorium you're looking for doesn't exist.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

          {/* Image */}
          <div className="h-72 md:h-96">
            <img
              src={auditorium.image}
              alt={auditorium.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">

            {/* Availability */}
            <span
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                auditorium.availability === "Available"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {auditorium.availability}
            </span>

            {/* Name */}
            <h1 className="mt-5 text-4xl font-bold text-gray-900">
              {auditorium.name}
            </h1>

            {/* Information */}
            <div className="mt-8 space-y-4">
              <p className="text-gray-600">
                <strong className="text-gray-900">
                  Capacity:
                </strong>{" "}
                {auditorium.capacity} seats
              </p>

              <p className="text-gray-600">
                <strong className="text-gray-900">
                  Location:
                </strong>{" "}
                {auditorium.location}
              </p>
            </div>

            {/* Facilities */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Facilities
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {auditorium.facilities.map((facility) => (
                  <span
                    key={facility}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm text-gray-700"
                  >
                    {facility}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
};

export default VenueDetails;

