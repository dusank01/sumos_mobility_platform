import { useNavigate } from 'react-router-dom';
import { InstitutionForm } from '../components/InstitutionForm';
import './home.css';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <img
        className="home-hero__shape"
        src="/assets/illustrations/hero-bg-shape.svg"
        width={1142.31}
        height={853.85}
        alt=""
        aria-hidden="true"
      />
      <div className="home-hero__inner container">
        <div className="home-hero__intro">
          <img
            className="home-hero__art home-hero__art--mobile"
            src="/assets/illustrations/hero-students.svg"
            width={560}
            height={380}
            alt=""
            aria-hidden="true"
          />
          <h1 id="home-title" className="home-hero__title">
            Your study exchange,
            <br className="only-desktop" /> all in one place
          </h1>
          <p className="home-hero__lead">
            Choose where you study now and where you are going. We’ll link you to the right assistant, FAQ, documents
            and contacts of both institutions.
          </p>
          <div className="home-card">
            <InstitutionForm
              submitLabel="Explore my mobility"
              onSubmit={(from, to) => navigate(`/services?from=${from}&to=${to}`)}
            />
          </div>
        </div>
        <img
          className="home-hero__art home-hero__art--desktop"
          src="/assets/illustrations/hero-students.svg"
          width={560}
          height={380}
          alt=""
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
