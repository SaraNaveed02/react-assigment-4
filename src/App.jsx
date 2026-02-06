import Navbar from "../src/component/Navbar";
import Hero from "../src/component/Hero";
import Trusted from "../src/component/Trusted";
import PromiseSection from "./component/PromiseSection";
import AwardsSection from "./component/AwardsSection";
import FeaturesTabs from "./component/FeaturesTabs";
import Testimonials from "./component/Testimonials";
import BusinessSolutionHero from "./component/BusinessSolutionHero";
import ResourceCard from "./component/ResourceCard";
import Footer from "./component/Footer";

function App() {
  return (
    <>
     <Navbar />
      <Hero />
      <Trusted />
      <PromiseSection />
      <AwardsSection/>
      <FeaturesTabs/>
      <Testimonials/>
      <BusinessSolutionHero/>
      <ResourceCard/>
      <Footer/>
    </>
  );
}

export default App;
