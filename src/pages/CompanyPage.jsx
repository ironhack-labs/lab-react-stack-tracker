import { useParams } from "react-router-dom";
import "./companypage.css"
import { Link } from "react-router-dom";

function CompanyPage({companies}) {

  let { companySlug } = useParams()

  if (!(companies.some((company) => company.slug === companySlug))) {
    return <div>Company not found</div>
  }

  return (
    <div className="generalPage">
      <h3>Company Profile</h3>
      {companies.map((company) => {
       {if (company.slug === companySlug) {
       return (
        <div key={company.id} className="companyPage">
            <img src={company.logo} alt={company.name} />
            <div className="info"> 
              <p className="name"> {company.name} </p>
              <p className="about"> About </p>
              <p className="description"> {company.description} </p>
            </div>
          </div> 
       ) 
       }}
      })}
      <div className="techs">
        {companies.map((company) => {
          if (company.slug === companySlug) {
            return company.techStack.map((tech) => (
            <div key={crypto.randomUUID()} className="tech">
                <Link to={`/tech/${tech.slug}?company=${company.slug}`} className="link">
                  <div className="button">
                   <img src={tech.image} />
                  </div>
                </Link>
                <p> {tech.name} </p>
            </div>
          ))}})}
      </div>
    </div>
  );
}

export default CompanyPage;
