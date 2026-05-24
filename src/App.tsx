import Hero from "./components/demo";
import { DoctorInfo } from "./components/doctor-info";
import { BookingSection } from "./components/booking-section";
import { ClinicLocations } from "./components/clinic-locations";
import { TestimonialsSection } from "./components/testimonials";
import { CinematicFooter } from "./components/ui/motion-footer";
import { Routes, Route } from "react-router-dom";
import { DetailsPage } from "./pages/Details";

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <main className="relative z-10 w-full bg-background border-b border-border shadow-2xl rounded-b-3xl">
        <Hero />
        <DoctorInfo />
        <BookingSection />
        <ClinicLocations />
        <TestimonialsSection />
      </main>
      <CinematicFooter />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details" element={<DetailsPage />} />
    </Routes>
  );
}

export default App;
