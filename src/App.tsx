import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PieceOfBulgaria from './components/PieceOfBulgaria';
import SignatureDishes from './components/SignatureDishes';
import FamilyTable from './components/FamilyTable';
import HiddenGarden from './components/HiddenGarden';
import BookOrOrder from './components/BookOrOrder';
import VisitSkalite from './components/VisitSkalite';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="bg-charcoal text-white w-full">
      <Navbar />
      <Hero />
      <PieceOfBulgaria />
      <SignatureDishes />
      <FamilyTable />
      <HiddenGarden />
      <BookOrOrder />
      <VisitSkalite />
      <Footer />
    </main>
  );
}
