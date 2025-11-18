import About from "@/components/about";
import Hero from "@/components/carousel";
import Categories from "@/components/categories";
import Contact from "@/components/contact";
import WhyUs from "@/components/why-us";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Categories />
      <WhyUs />
      <Contact />
    </div>
  );
};

export default Home;
