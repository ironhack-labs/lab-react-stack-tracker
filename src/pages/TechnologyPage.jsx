import { Link, useParams, useSearchParams } from "react-router-dom";

function TechnologyPage( { technologies } ) {

  const params = useParams();
  const techSlug = params.techSlug;
  const techProfile = technologies.find((tech) => tech.slug === techSlug);

  const [searchParams] = useSearchParams();
  const companySlug = searchParams.get("company");
 
  return (
    <div>
      <h1>Technology Details</h1>

      {techProfile && (
      <>
        <div className="container">
          <img src={techProfile.image} alt={techProfile.name} className="thumb" />
          <div className="description">
            <h2>{techProfile.name}</h2>
            <span>About</span>
            <p>{techProfile.description}</p>
          </div>

        </div>
      </>
      )}
      <Link
        to={companySlug ? `/company/${companySlug}` : "/"}
        className="back-link"
      >
        ← Back
      </Link>
    </div>
  );
}

export default TechnologyPage;
