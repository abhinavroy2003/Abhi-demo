export default function ContactPage() {
  return (
    <section className="section row">
      <form className="card card-body">
        <h1>Contact Us</h1>
        <input className="input" placeholder="Your name" />
        <input className="input" placeholder="Email" />
        <textarea placeholder="Message" />
        <button className="btn">Send Message</button>
      </form>
      <aside className="card card-body">
        <h3>Visit Store</h3>
        <p>Sweet Delights, 21 Dessert Lane, Mumbai</p>
        <p>Email: hello@sweetdelights.com</p>
        <p>Phone: +91 98765 43210</p>
      </aside>
    </section>
  );
}
