import { Link } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  return (
    <section className="home" aria-labelledby="home-heading">
      <div className="home-content">
        <p className="eyebrow">Chicago Mediterranean Kitchen</p>
        <h1 id="home-heading">Little Lemon</h1>
        <p className="home-subtitle">Bright family recipes served with a modern touch.</p>
        <p className="home-description">
          Enjoy fresh mezze, seasonal plates, and warm hospitality from our family-owned restaurant in the heart of Chicago.
        </p>
        <div className="home-actions" aria-label="Primary actions">
          <Link to="/reservation" className="btn btn-primary">
            Reserve a Table
          </Link>
          <Link to="/menu" className="btn btn-secondary">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home
