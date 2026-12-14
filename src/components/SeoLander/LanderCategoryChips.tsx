import { Link } from "react-router-dom";
import { catalogData } from "../../comms/comms";
import { categoryUrl } from "../../routes/paths";

type LanderCategoryChipsProps = {
  titleId: string;
  excludeCategoryIds?: readonly string[];
};

export function LanderCategoryChips({
  titleId,
  excludeCategoryIds = ["chemicals"],
}: LanderCategoryChipsProps) {
  const excluded = new Set(excludeCategoryIds);

  return (
    <section className="shell section section--alt ksl-products-nav" aria-labelledby={titleId}>
      <div className="section__header">
        <div>
          <p className="eyebrow">Our products</p>
          <h2 id={titleId} className="section__title">
            Explore product categories
          </h2>
        </div>
      </div>
      <nav className="ksl-category-chips" aria-label="Product main categories">
        {catalogData.categories
          .filter((category) => !excluded.has(category.id))
          .map((category) => (
            <Link key={category.id} to={categoryUrl(category.id)} className="ksl-category-chip">
              {category.name}
            </Link>
          ))}
      </nav>
    </section>
  );
}
