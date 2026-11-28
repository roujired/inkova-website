import Header from '../components/Header';
import Hero from '../sections/Hero';
import Manifesto from '../sections/Manifesto';
import ServicesIndex from '../sections/ServicesIndex';
import Process from '../sections/Process';
import WhyInkova from '../sections/WhyInkova';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import { ClientStrip, FeaturedWork, LatestPosts, Showreel } from '../sections/HomeExtras';

/** Home V2: proof first (real photos, featured work, showreel), then services and approach. */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ClientStrip />
        <FeaturedWork />
        <ServicesIndex />
        <Showreel />
        <Manifesto />
        <Process />
        <WhyInkova />
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
