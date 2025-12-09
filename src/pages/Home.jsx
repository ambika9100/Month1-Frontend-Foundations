import Header from "../components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <section className="hero">
        <h1>Welcome to TechVision</h1>
        <p>Your trusted partner for IT services, digital solutions, and web development.</p>
        <a href="/services" className="btn">Explore Services</a>
      </section>
    </>
  );
}
