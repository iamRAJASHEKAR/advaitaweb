import { Link } from "react-router-dom";
import { strings } from "../../comms/strings";
import { paths } from "../../routes/paths";
import "./NotFoundPage.css";

type NotFoundPageProps = {
  /** Optional short context, e.g. "product" or "category". */
  resourceLabel?: string;
};

export function NotFoundPage({ resourceLabel }: NotFoundPageProps) {
  const heading = resourceLabel
    ? `This ${resourceLabel} could not be found`
    : "Page not found";

  return (
    <section className="shell section not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title" className="not-found__title">
        {heading}
      </h1>
      <p className="not-found__body">
        The link may be outdated, or the page may have moved. Try one of these
        useful destinations instead.
      </p>
      <div className="not-found__actions">
        <Link to={paths.home} className="btn btn--primary">
          Home
        </Link>
        <Link to={paths.products} className="btn btn--outline">
          {strings.nav.products}
        </Link>
        <Link to={paths.contact} className="btn btn--outline">
          {strings.nav.contactUs}
        </Link>
      </div>
    </section>
  );
}
