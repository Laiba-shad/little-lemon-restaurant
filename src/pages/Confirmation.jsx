import { Link } from 'react-router-dom'
import '../styles/Confirmation.css'

function Confirmation() {
  return (
    <section className="confirmation" aria-labelledby="confirmation-heading">
      <h1 id="confirmation-heading">Your Table Is Reserved</h1>
      <p>Thank you for booking with Little Lemon. We look forward to welcoming you.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  )
}

export default Confirmation
