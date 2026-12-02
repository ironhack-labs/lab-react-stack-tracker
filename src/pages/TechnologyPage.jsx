import { Link, useParams, useSearchParams } from "react-router-dom";

function TechnologyPage({technologies}) {

  let { technologySlug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const company = searchParams.get("company")

  return (
    <div>
      <h3>Technology Details</h3>
      {technologies.map((technology)=> {
        {if (technology.slug === technologySlug) {
          return (
            <div key={technology.id} className="companyPage">
            <img src={technology.image} alt={technology.name} />
            <div className="info"> 
              <p className="name"> {technology.name} </p>
              <p className="about"> About </p>
              <p className="description"> {technology.description} </p>
            </div>
          </div> 
          )
        }}
      })}
      <Link to={`/company/${company}`} className="backButton"> Back </Link> 
    </div>
  );
}

export default TechnologyPage;
