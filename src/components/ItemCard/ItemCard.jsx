import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const ItemCard = ({ item }) => {
  const { _id, name, price, subcategory, shortDescription, photo } = item;

  return (
    <article className="art-card">
      <Link to={`/ItemDetails/${_id}`} className="art-image">
        <img src={photo} alt={name} loading="lazy" />
        {subcategory && <span className="art-category">{subcategory}</span>}
      </Link>
      <div className="art-info">
        <div className="art-title-row">
          <h3>{name}</h3>
          <span className="art-price">৳{price}</span>
        </div>
        <p>{shortDescription}</p>
        <Link to={`/ItemDetails/${_id}`} className="text-link">Discover this piece <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
};

ItemCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    subcategory: PropTypes.string,
    shortDescription: PropTypes.string,
    photo: PropTypes.string.isRequired,
  }).isRequired,
};

export default ItemCard;
