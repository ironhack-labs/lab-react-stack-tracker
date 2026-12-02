import { Link, useParams, useSearchParams } from "react-router-dom";

function TechnologyPage({technologies}) {

  let { technologySlug } = useParams()
  const [searchParams] = useSearchParams()

  const company = searchParams.get("company")
  const technology = technologies.find((technology) => (technology.slug === technologySlug))

  if (!technology) {
    return <div> Technology not found! </div>
  }

  return (
    <div>
      <h3>Technology Details</h3>
            <div key={technology.id} className="companyPage">
            <img src={technology.image} alt={technology.name} />
            <div className="info"> 
              <p className="name"> {technology.name} </p>
              <p className="about"> About </p>
              <p className="description"> {technology.description} </p>
            </div>
          </div> 
      {company && <Link to={`/company/${company}`} className="backButton"> Back </Link> }
    </div>
  );
}

export default TechnologyPage;
