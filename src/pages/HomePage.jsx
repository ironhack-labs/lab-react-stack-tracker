import { Link } from "react-router-dom";

function HomePage({ companies }) {
  return (
    <div className="Home">
      <section className="hero">
        <span className="eyebrow">
          Explore the tech landscape
        </span>

        <h1>
          StackTracker: Discover Tech Stacks Used
          by Top Companies
        </h1>

        <p>
          Explore companies, frameworks and
          technologies shaping the digital world.
        </p>
      </section>

      <div className="list">
        {companies.map(company => (
          <Link
            to={`/company/${company.slug}`}
            key={company.id}
            className="card"
          >
            <img
              src={company.logo}
              alt=""
              className="thumb"
            />

            <span className="name">
              {company.name}
            </span>

            <span className="card-label">
              Explore tech stack →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HomePage;