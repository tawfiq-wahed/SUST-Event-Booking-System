
import {
  FaUsers,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import Button from "./buttons";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { toMediaUrl } from "../../api/client";
>>>>>>> origin/master
=======
import { toMediaUrl } from "../../api/client";
>>>>>>> 94515b4 (full backend)

const AuditoriumCard = ({ auditorium }) => {
  const navigate = useNavigate();

  const {
    id,
    name,
    capacity,
    location,
    image,
    facilities,
  } = auditorium;

  const handleBooking = () => {
    // Check logged-in user
<<<<<<< HEAD
<<<<<<< HEAD
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    // User must login before booking
    if (!currentUser) {
=======
=======
>>>>>>> 94515b4 (full backend)
    const token = localStorage.getItem("token");

    // User must login before booking
    if (!token) {
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
      navigate("/login");
      return;
    }

    // Go directly to booking page
    navigate(`/booking/${id}`);
  };

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {/* Auditorium Image */}
      <div className="relative h-56 overflow-hidden">

        <img
<<<<<<< HEAD
<<<<<<< HEAD
          src={image}
=======
          src={toMediaUrl(image)}
>>>>>>> origin/master
=======
          src={toMediaUrl(image)}
>>>>>>> 94515b4 (full backend)
          alt={name}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />

      </div>

      {/* Card Content */}
      <div className="flex min-h-[430px] flex-col p-6">

        {/* Name */}
        <h3 className="min-h-[56px] text-xl font-bold text-gray-900">
          {name}
        </h3>

        {/* Auditorium Information */}
        <div className="mt-4 space-y-3 text-sm text-gray-600">

          {/* Capacity */}
          <div className="flex items-center gap-3">
            <FaUsers className="text-green-800" />
            <span>
              {capacity} seats
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-green-800" />
            <span>
              {location}
            </span>
          </div>

        </div>

        {/* Facilities */}
        <div className="mt-5">

          <h4 className="mb-3 text-sm font-semibold text-gray-900">
            Facilities
          </h4>

          <div className="flex flex-wrap gap-2">

            {facilities?.map((facility) => (
              <span
                key={facility}
                className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs text-gray-600"
              >
                <FaCheckCircle className="text-green-500" />
                {facility}
              </span>
            ))}

          </div>

        </div>

        {/* Booking Button */}
        <div className="mt-auto pt-6">

          <Button
            variant="primary"
            className="ml-0 w-full"
            onClick={handleBooking}
          >
            Book Venue
          </Button>

        </div>

      </div>

    </article>
  );
};

export default AuditoriumCard;

