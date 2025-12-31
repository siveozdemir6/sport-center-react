import Navbar from '../../components/Navbar';
import Hero from '../../components/Hero';
import Stats from '../../components/Stats';
import Classes from '../../components/Classes';
import BMICalculator from '../../components/BMICalculator';
import Trainers from '../../components/Trainers';
import Purchase from '../../components/Purchase';
import Reviews from '../../components/Reviews';
import Contact from '../../components/Contact';
import Footer from '../../components/Footer';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <Stats />
      <Classes />
      <BMICalculator />
      <Trainers />
      <Purchase />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
