import Hero from './components/Hero.jsx';
import Congratulations from './components/Congratulations.jsx';
import EventDetails from './components/EventDetails.jsx';
import Program from './components/Program.jsx';
import Graduates from './components/Graduates.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Congratulations />
        <EventDetails />
        <Program />
        <Graduates />
      </main>
      <Footer />
    </>
  );
}
