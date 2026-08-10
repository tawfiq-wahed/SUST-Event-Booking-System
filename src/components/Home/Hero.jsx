import { Link } from "react-router-dom";
import Button from "../ui/buttons";

const Hero = () => {
  return (
    <section >
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="max-w-3xl">

          <p className=" uppercase tracking-widest text-gray-800 mb-4">
            Shahjalal University of Science and Technology
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black">
            University <span className="text-green-800">Auditorium &</span>
            <br />
            <span className="text-green-800"> Ground  </span> Booking System
          </h1>

          <p className="mt-6 text-lg text-gray-900">
            Book auditoriums, manage university events,
            track schedules, and collaborate with clubs
            from one modern platform.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <Link to="/venues">
              <Button variant="primary">
                Book Auditorium & Ground
              </Button>
            </Link>

            <Link to="/event">
              <Button variant="secondary">
                Explore Events
              </Button>
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;