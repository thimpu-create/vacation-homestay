import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoomsAndGallery } from './components/RoomsAndGallery';
import { ExploreUmrangso } from './components/ExploreUmrangso';
import { LocationAndBooking } from './components/LocationAndBooking';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-stone text-obsidian">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <RoomsAndGallery />
        <ExploreUmrangso />
        <LocationAndBooking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
