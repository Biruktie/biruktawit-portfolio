import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Competencies from "../components/Competencies";
import ProjectsPreview from "../components/ProjectsPreview";
import Testimonial from "../components/Testimonials";
import Footer from "../components/Footer";
import About from "../components/About";
import ContactsForm from "../components/ContactsForm";
import Services from "../components/Services";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Competencies />
      <ProjectsPreview />
      <Testimonial />
      <ContactsForm />
      <Footer />
    </main>
  );
}
