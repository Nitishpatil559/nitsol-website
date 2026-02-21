import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      
      {/* Hero Section */}
      <section style={{ 
        background: "linear-gradient(to right, #4f46e5, #2563eb)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
          NitSol – Nitish IT Solutions
        </h1>
        <p style={{ fontSize: "20px", marginBottom: "30px" }}>
          Building scalable mobile apps and high-converting websites from Miyapur, Hyderabad.
        </p>

        <a
          href="https://wa.me/917799595859"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "white",
            color: "#2563eb",
            padding: "12px 25px",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: "bold"
          }}
        >
          WhatsApp Us
        </a>
      </section>

      {/* Services */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>Our Services</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", marginTop: "30px" }}>
          <div>
            <h3>Mobile App Development</h3>
            <p>Android & iOS apps built for performance and scalability.</p>
          </div>
          <div>
            <h3>Website Development</h3>
            <p>Fast, SEO-optimized websites that convert visitors into customers.</p>
          </div>
          <div>
            <h3>Custom Software</h3>
            <p>Automation and enterprise-grade solutions tailored to your business.</p>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section style={{ background: "#f4f4f4", padding: "60px 20px", textAlign: "center" }}>
        <h2>Our Recent Projects</h2>
        <div style={{ marginTop: "30px" }}>
          <p>
            <a href="https://a0.dev/app/074aab74-a96c-49b8-88c7-97eab8e0d166/new" target="_blank" rel="noopener noreferrer">
              Food Delivery App
            </a>
          </p>
          <p>
            <a href="https://a0.dev/app/8f3eff1f-4e6a-4c17-b9e0-a0ba1ef93dc3/new" target="_blank" rel="noopener noreferrer">
              Business Service App
            </a>
          </p>
          <p>
            <a href="https://a0.dev/app/71d83299-0651-44eb-9695-77ec7df7a105/new" target="_blank" rel="noopener noreferrer">
              E-Commerce Platform
            </a>
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>What Our Clients Say</h2>
        <div style={{ marginTop: "30px" }}>
          <p>⭐ “NitSol delivered our mobile app before deadline. Excellent quality!” – Rohit Sharma</p>
          <p>⭐ “Our website traffic doubled after launch. Highly professional team.” – Priya Reddy</p>
          <p>⭐ “Reliable IT partner in Miyapur. Strong technical expertise.” – Arjun Verma</p>
        </div>
      </section>

      {/* Contact */}
      <section style={{ background: "#111", color: "white", padding: "50px 20px", textAlign: "center" }}>
        <h2>Contact Us</h2>
        <p>Email: contact@nitsol.tech</p>
        <p>Phone: +91 77995 95859</p>
        <p>Location: Miyapur, Hyderabad</p>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px", background: "#000", color: "white" }}>
        © {new Date().getFullYear()} NitSol – Nitish IT Solutions
      </footer>

    </div>
  );
}

export default App;
