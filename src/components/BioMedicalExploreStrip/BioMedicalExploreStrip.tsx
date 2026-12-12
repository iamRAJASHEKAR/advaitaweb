import { Link } from "react-router-dom";
import { getBioMedicalExploreLinks } from "../../comms/seoRoutesData";
import "./BioMedicalExploreStrip.css";

type BioMedicalExploreStripProps = {
  currentPath?: string;
};

export function BioMedicalExploreStrip({
  currentPath,
}: BioMedicalExploreStripProps) {
  const links = getBioMedicalExploreLinks(currentPath);

  if (links.length === 0) return null;

  return (
    <nav
      className="bmw-explore"
      aria-labelledby="bmw-explore-title"
    >
      <div className="bmw-explore__header">
        <p className="bmw-explore__eyebrow">Related BMW pages</p>
        <h2 id="bmw-explore-title" className="bmw-explore__title">
          Explore by category &amp; location
        </h2>
        <p className="bmw-explore__body">
          Browse localisation and technical BMW bin / trolley pages — same
          product catalogue, distinct search intent.
        </p>
      </div>
      <ul className="bmw-explore__list">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="bmw-explore__link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
