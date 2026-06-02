import '../styles/About.css'

function About() {
  return (
    <section className="about" aria-labelledby="about-heading">
      <h1 id="about-heading">About Little Lemon</h1>
      <div className="about-content">
        <p>
          Little Lemon is a family-owned Mediterranean restaurant that has been serving Chicago since 1978.
          We focus on traditional recipes passed down through generations, presented with a fresh modern touch.
        </p>
        <p>
          Our chef, Mario, uses seasonal ingredients to create authentic dishes that bring people together around
          the table.
        </p>
      </div>
    </section>
  )
}

export default About
