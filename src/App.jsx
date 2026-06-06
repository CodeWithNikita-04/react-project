import Header from "./components/Header";
import Hero from "./components/Hero";
import StorySections from "./components/StorySections";
import OfferSection from "./components/OfferSection";
import Testimonial from "./components/Testimonial";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="page">
      <Header />
      <Hero />
      <StorySections />
      <OfferSection />
      <Testimonial />
      <Newsletter />
      <Footer />
    </main>
  );
}

