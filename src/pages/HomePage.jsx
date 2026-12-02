import { Link } from "react-router-dom";
import "./homepage.css"

function HomePage({companies}) {
  return (
    <div className="companyPage">
      <h3>StackTracker: Discover Tech Stacks Used by Top Companies</h3>
      <div className="companies">
        {companies.map((company) => (
          <div key={company.id} className="company">
          <Link to={`/companies/${company.slug}`}> 
            <p> {company.name}  </p>
            <img src={company.logo} alt={company.name} />
          </Link>
          </div> 
        ))}
      </div>
    </div>
  );
}

export default HomePage;
