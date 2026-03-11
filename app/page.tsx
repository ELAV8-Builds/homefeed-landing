import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ForYou from "./components/ForYou";
import Neighborhoods from "./components/Neighborhoods";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <ForYou />
      <Neighborhoods />
      <Waitlist />
      <Footer />
    </>
  );
}
