import "./CategoryGridSection.css";
import type { ProductCategory } from "../../comms/types";
import { strings } from "../../comms/strings";

import washingmanageImg from "../../assets/washingmanage.webp";
import wastemanageImg from "../../assets/wastemanage.webp";
import outdoormanageImg from "../../assets/outdoormanage.webp";
import femininehygieneImg from "../../assets/feminehygiene.webp";
import pvcCurtainImg from "../../assets/pvccurtain.webp";
import biomedicalWasteImg from "../../assets/bmwcategory.webp";
import commercialKitchenImg from "../../assets/kitchenandcutlery.webp";

const categoryImages: Record<string, string> = {
  washroom: washingmanageImg,
  waste: wastemanageImg,
  outdoor: outdoormanageImg,
  "feminine-hygiene": femininehygieneImg,
  "pvc-curtains": pvcCurtainImg,
  "bio-medical-waste-solutions": biomedicalWasteImg,
  "commercial-kitchen-solutions": commercialKitchenImg,
};

/** Banner-style artwork that needs a wider crop than product photos */
const bannerCategoryIds = new Set(["commercial-kitchen-solutions"]);

export type CategoryGridSectionProps = {
  categories: ProductCategory[];
  onSelectCategory: (categoryId: string) => void;
};

export function CategoryGridSection({
  categories,
  onSelectCategory,
}: CategoryGridSectionProps) {
  return (
    <section id="solutions" className="shell section category-grid-section">
      <div className="section__header">
        <div>
          <p className="eyebrow">{strings.solutions.eyebrow}</p>
          <h2 className="section__title">{strings.solutions.title}</h2>
          <p className="section__body">{strings.solutions.body}</p>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const isBanner = bannerCategoryIds.has(category.id);

          return (
            <button
              type="button"
              key={category.id}
              className={`category-grid-card${isBanner ? " category-grid-card--banner" : ""}`}
              onClick={() => onSelectCategory(category.id)}
            >
              <div className="category-grid-card__image-wrap">
                <img
                  src={categoryImages[category.id]}
                  alt={`${category.name} — stainless steel kitchen equipment, utensils, cutlery and tableware`}
                  className="category-grid-card__img"
                  loading="lazy"
                />
              </div>
              <div className="category-grid-card__content">
                <h3 className="category-grid-card__title">{category.name}</h3>
                <p className="category-grid-card__tagline">{category.tagline}</p>
                <span className="category-grid-card__cta">View products →</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
