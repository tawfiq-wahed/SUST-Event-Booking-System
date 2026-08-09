import Hero from "../components/home/Hero";
import Statistics from "../components/home/Statistics";
import Features from "../components/home/Features";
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