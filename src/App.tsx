import { SvgDefs } from "./components/ConclaveMark";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Work from "./components/Work";
import Wrapped from "./components/Wrapped";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <SvgDefs />
      <Hero />
      <main>
        <About />
        <Stats />
        <Work />
        <Wrapped />
      </main>
      <Footer />
    </>
  );
}
