
import { Link, Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <>
      <header>
        <h1>FitBook</h1>

        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          {' | '}
          <Link to="/classes">Classes</Link>
          {' | '}
          <Link to="/bookings">My Bookings</Link>
          {' | '}
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>FitBook - Fitness Class Booking</p>
      </footer>
    </>
  )
}

export default MainLayout
