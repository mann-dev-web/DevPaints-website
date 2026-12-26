import { Routes, Route } from "react-router-dom";

// Global Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Homepage Components
import MicroSlats from "./components/MicroSlats";
// import Hero from "./components/Hero";
import Services from "./components/Services";
import BrandLogoStrip from "./components/BrandLogoStrip";
import LiquidDrag from "./components/LiquidDrag";
import Trust from "./components/Trust";
import Process from "./components/Process";
import CardSwap from "./components/CardSwap";
// import Reviews from "./components/Reviews"
// import Reviews from "./components/Reviews";
import OptionWheel from "./components/OptionWheel";
import ServiceAreas from "./components/ServiceAreas";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";

//Pages
import ServicesPage from "./pages/ServicesPage";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";

//Homepage component
function Home() {
  return (
    <>
      <div style={{ width: "100%", height: "600px", position: "relative" }}>
        <MicroSlats
          preset="swell"
          color="#e6d498"
          glintColor="#eab308"
          backgroundColor="#ffffff"
          slatWidth={10}
          slatHeight={25}
          gap={3}
          roundness={0.75}
          interactive
          cursorStrength={1}
          cursorSize={40}
          swirl={0}
          trail={1.4}
          lean={0}
          intro
        />
      </div>
      {/* <Hero /> */}
      <Services />
      <BrandLogoStrip />

      {/* <LogoLoop /> */}
      <LiquidDrag />
      <Trust />
      <Process />
      <CardSwap />
      {/* <Reviews /> */}
      <OptionWheel />
      {/* <OptionWheel
        items={["hello", "House", "Techno", "Jazz", "Lo-Fi", "Synthwave"]}
        defaultSelected={2}
        textColor="#a6a6a6"
        activeColor="#ffffff"
        side="left"
        fontSize={3}
        spacing={1.4}
        curve={1}
        tilt={6}
        blur={2}
        fade={0.25}
        smoothing={200}
        inset={80}
        loop={false}
        draggable
        soundUrl="/assets/sounds/click-soft.mp3"
        soundVolume={0.5}
        onChange={(index, item) => console.log(index, item)}
      />  */}
      <ServiceAreas />
      <FAQ />
      <FinalCTA />
      
    </>
  );
}

//Main App component
function App() {
  return (
    <>
      {/* Navbar - Visible on all pages */}
      <Navbar />

      {/* Page Routing */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/services" element={<ServicesPage />} />

        <Route path="/gallery" element={<Gallery />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        {/* 404 Page */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>

      {/* Footer - Visible on all pages */}
      <Footer />
    </>
  );
}

export default App;
