import { Link } from "react-router-dom";

import Button from "../ui/buttons";

const CTASection = () => {
  return (
    <section className="bg-gradient-to-r from-white to-white py-20 text-green-800 ">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">
          Ready to Organize Your Next Event?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Find the perfect venue, manage your event, and make your university
          experience more memorable.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/venues">
            <Button variant="primary">
              Book an Auditorium & Ground
            </Button>
          </Link>

          <Link to="/event">
            <Button variant="secondary">
              Explore Events
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;