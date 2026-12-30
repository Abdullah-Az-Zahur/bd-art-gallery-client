import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import ItemCard from "../ItemCard/ItemCard";

const CraftItems = ({ items }) => {
  const featuredItems = (Array.isArray(items) ? items : []).slice(0, 6);

  return (
    <section className="collection-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE CURATED COLLECTION</p>
          <h2>Find a piece that feels <em>like you.</em></h2>
        </div>
        <Link to="/allItems" className="text-link">View all artwork <span aria-hidden="true">↗</span></Link>
      </div>
      {featuredItems.length ? (
        <div className="art-grid">
          {featuredItems.map((item) => (
          <ItemCard key={item._id} item={item}></ItemCard>
          ))}
        </div>
      ) : (
        <p className="empty-state">The gallery is being refreshed. Please check back soon.</p>
      )}
    </section>
  );
};

CraftItems.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object),
};

export default CraftItems;
