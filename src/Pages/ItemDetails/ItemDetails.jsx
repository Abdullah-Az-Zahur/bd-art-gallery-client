import { Helmet } from "react-helmet";
import { Link, useLoaderData } from "react-router-dom";

const ItemDetails = () => {
  const item = useLoaderData();
  const {
    name,
    price,
    subcategory,
    shortDescription,
    rating,
    customization,
    stockStatus,
    photo,
  } = item;

  return (
    <article className="item-detail">
      <Helmet><title>{name} | BD Art Gallery</title></Helmet>
      <div className="item-detail-image">
        <img src={photo} alt={name} />
      </div>
      <div className="item-detail-copy">
        <Link to="/allItems" className="text-link">← Back to the gallery</Link>
        <p className="eyebrow">{subcategory}</p>
        <h1>{name}</h1>
        <p className="item-detail-price">৳{price}</p>
        <p className="item-description">{shortDescription}</p>
        <dl className="item-facts">
          <div><dt>Rating</dt><dd>{rating}</dd></div>
          <div><dt>Customization</dt><dd>{customization}</dd></div>
          <div><dt>Availability</dt><dd>{stockStatus}</dd></div>
        </dl>
      </div>
    </article>
  );
};

export default ItemDetails;
