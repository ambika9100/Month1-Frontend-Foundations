import Header from "../components/Header";

export default function Services() {
  return (
    <>
      <Header />
      <section className="content">
        <h1>Our Services</h1>
        <div className="services-box">
          <div className="card">Website Development</div>
          <div className="card">App Development</div>
          <div className="card">UI/UX Design</div>
          <div className="card">Cloud Solutions</div>
        </div>
      </section>
    </>
  );
}
