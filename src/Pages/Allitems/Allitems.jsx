import { Helmet } from "react-helmet";
import { useLoaderData } from "react-router-dom";
import ItemCard from "../../components/ItemCard/ItemCard";

const Allitems = () => {
  const items = useLoaderData();
  const artwork = Array.isArray(items) ? items : [];

  return (
    <section className="all-art-page">
      <Helmet><title>Explore the collection | BD Art Gallery</title></Helmet>
      <div className="page-intro">
        <p className="eyebrow">THE OPEN GALLERY</p>
        <h1>Art worth <em>looking closer.</em></h1>
        <p>Original works and handmade pieces from a growing community of artists.</p>
        <span>{artwork.length} {artwork.length === 1 ? "piece" : "pieces"} in the collection</span>
      </div>
      {artwork.length ? (
        <div className="art-grid">
          {artwork.map((item) => <ItemCard key={item._id} item={item} />)}
        </div>
      ) : (
        <p className="empty-state">There are no artworks to show just yet.</p>
      )}
    </section>
  );
};

export default Allitems;
