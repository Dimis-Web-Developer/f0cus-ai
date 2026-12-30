import Hero from "../components/landing/Hero";
import Showcase from "../components/landing/Showcase";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";

const Home = () => {
  return (
    <main>
      <Hero />
      <Showcase />
      <Features />
      <HowItWorks />
      <CallToAction />
    </main>
  );
};

export default Home;