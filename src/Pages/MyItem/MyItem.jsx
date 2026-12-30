import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiFetch, readApiResponse } from "../../lib/api";
import { AuthContext } from "../../providers/AuthProvider";

const MyItem = () => {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/myItems")
      .then(readApiResponse)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((error) => Swal.fire("Unable to load your artwork", error.message, "error"))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user?.email]);

  const handleDelete = async (id) => {
    const confirmation = await Swal.fire({
      title: "Remove this artwork?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Remove artwork",
      cancelButtonText: "Keep it",
    });
    if (!confirmation.isConfirmed) return;

    try {
      await readApiResponse(await apiFetch(`/items/${id}`, { method: "DELETE" }));
      setItems((current) => current.filter((item) => item._id !== id));
      await Swal.fire("Artwork removed", "", "success");
    } catch (error) {
      await Swal.fire("Unable to remove artwork", error.message, "error");
    }
  };

  return (
    <section className="owned-art-page">
      <Helmet><title>My collection | BD Art Gallery</title></Helmet>
      <div className="page-intro owned-intro">
        <p className="eyebrow">YOUR STUDIO</p>
        <h1>Your <em>collection.</em></h1>
        <p>Manage the artwork you have shared with the gallery.</p>
        <Link to="/addItem" className="button button-primary">Add a new piece <span aria-hidden="true">↗</span></Link>
      </div>
      {loading ? (
        <p className="empty-state">Loading your artwork…</p>
      ) : items.length ? (
        <div className="owned-grid">
          {items.map((item) => (
            <article className="owned-card" key={item._id}>
              <img src={item.photo} alt={item.name} />
              <div className="owned-card-copy">
                <p className="eyebrow">{item.subcategory}</p>
                <h2>{item.name}</h2>
                <p className="owned-price">৳{item.price}</p>
                <div className="owned-actions">
                  <Link to={`/updateItem/${item._id}`} className="button button-primary">Edit artwork</Link>
                  <button type="button" className="button button-outline" onClick={() => handleDelete(item._id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>You haven’t shared any artwork yet.</p>
          <Link to="/addItem" className="text-link">Add your first piece <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </section>
  );
};

export default MyItem;
