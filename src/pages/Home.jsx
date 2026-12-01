<<<<<<< HEAD
<<<<<<< HEAD
import Hero from "../components/home/Hero";
import Statistics from "../components/home/Statistics";
import Features from "../components/home/Features";
=======
import Hero from "../components/Home/Hero";
import Statistics from "../components/Home/Statistics";
import Features from "../components/Home/Features";
>>>>>>> origin/master
=======
import Hero from "../components/Home/Hero";
import Statistics from "../components/Home/Statistics";
import Features from "../components/Home/Features";
>>>>>>> 94515b4 (full backend)
import UpcomingEvents from "../components/Home/UpcomingEvents";
import AuditoriumSection from "../components/Home/AuditoriumSection";
import CTASection from "../components/Home/CTA";


const Home = () => {
  return (
    <>
      <Hero />
      <Statistics/>
      <Features/>
      <UpcomingEvents/>
      <AuditoriumSection/>
      <CTASection/>
      
    </>
  );
};

export default Home;