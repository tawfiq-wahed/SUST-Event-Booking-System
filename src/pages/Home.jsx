import Hero from "../components/Home/Hero";
import Statistics from "../components/Home/Statistics";
import Features from "../components/Home/Features";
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