import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  crumbs?: Crumb[];
}

export default function PageHero({ title, crumbs }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Container className="text-center position-relative">
        <h1>{title}</h1>
        {crumbs && crumbs.length > 0 && (
          <ul className="breadcrumb-custom justify-content-center">
            {crumbs.map((c, i) => (
              <li key={i} className="d-flex align-items-center gap-1">
                {i > 0 && <span className="text-muted">›</span>}
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
