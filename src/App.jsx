import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./index.css";

import Nav from "./components/sections/nav.jsx";
import Hero from "./components/sections/hero.jsx";
import Contact from "./components/sections/contact.jsx";
import Offer from "./components/sections/offer.jsx";
import Faq from "./components/sections/faq.jsx";
import Showcase from "./components/sections/showcase.jsx";
import LogoCarousel from "./components/sections/logo-carousel.jsx";
import Footer from "./components/sections/footer.jsx";

function App() {
  

  return (
    <>
      <section>
        <Nav />
      </section>
      <section>
        <Hero/>
      </section>
      <section>
        <Offer />
      </section>
      <section>
        <Faq />
      </section>
      <section>
        <Showcase />
      </section>
      <section>
        <LogoCarousel />
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
}

export default App;
