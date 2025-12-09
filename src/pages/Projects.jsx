import Header from "../components/Header";

export default function Projects() {
  return (
    <>
      <Header />
      <section className="content">
        <h1>Our Projects</h1>
        <div className="services-box">
          <div className="card">E-commerce Website</div>
          <div className="card">Hospital Management System</div>
          <div className="card">Portfolio Website</div>
          <div className="card">Business Dashboard</div>
        </div>
      </section>
    </>
  );
}
