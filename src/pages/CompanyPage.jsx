import { Link, useParams } from "react-router-dom";

function CompanyPage( {companies} ) {

  const params = useParams();
  const companySlug = params.companySlug;
  const companyProfile = companies.find((company) => company.slug === companySlug);

  return (
    <div className="CompanyPage">
      <h1>Company Profile</h1>

      {companyProfile && (
      <>
        <div className="container">
          <img src={companyProfile.logo} alt={companyProfile.name} className="thumb" />
          <div className="description">
            <h2>{companyProfile.name}</h2>
            <span>About</span>
            <p>{companyProfile.description}</p>
            <a href={companyProfile.website}>{companyProfile.website}</a>
          </div>

        </div>

        <h2>Technology Stack</h2>
        <div className="slider">
          {companyProfile.techStack.map(companyTech => (
            <Link to={`/tech/${companyTech.slug}?company=${companySlug}`} key={companyTech.slug} className="card">
              <img src={companyTech.image} alt={companyTech.name} className="thumb" />
              <span className="name">{companyTech.name}</span>
            </Link>
          ))}
        </div>
      </>
      )}
    </div>
  );
}

export default CompanyPage;
