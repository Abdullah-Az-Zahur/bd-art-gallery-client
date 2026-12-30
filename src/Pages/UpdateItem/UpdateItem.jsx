import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";
import { apiFetch, readApiResponse } from "../../lib/api";

const UpdateItem = () => {
  const item = useLoaderData();

  const {
    _id,
    name,
    price,
    subcategory,
    shortDescription,
    rating,
    customization,
    stockStatus,
    photo,
    processing_time,
  } = item;

  const handleUpdateItem = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value;
    const price = form.price.value;
    const subcategory = form.subcategory.value;
    const shortDescription = form.shortDescription.value;
    const rating = form.rating.value;
    const customization = form.customization.value;
    const stockStatus = form.stockStatus.value;
    const processing_time = form.processing_time.value;
    const photo = form.photo.value;

    const updatedItem = {
      name,
      price,
      subcategory,
      shortDescription,
      rating,
      customization,
      stockStatus,
      photo,
      processing_time,
    };

    apiFetch(`/items/${_id}`, {
      method: "PUT",
      body: JSON.stringify(updatedItem),
    })
      .then(readApiResponse)
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            title: "Success!",
            text: "Item Updated Successfully",
            icon: "success",
            confirmButtonText: "Cool",
          });
        }
      })
      .catch((error) => Swal.fire("Unable to update artwork", error.message, "error"));
  };

  return (
    <div className="editor-card">
      <p className="eyebrow">YOUR STUDIO</p>
      <h2>Update your artwork</h2>
      <form onSubmit={handleUpdateItem} className="editor-form">
        {/* form name and quantity row */}
        <div className="md:flex mb-8">
          <div className="form-control md:w-1/2">
            <label className="label">
              <span className="label-text">Item Name</span>
            </label>
            <label className="input-group">
              <input
                type="text"
                name="name"
                defaultValue={name}
                placeholder="Name"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
          <div className="form-control md:w-1/2 ml-4">
            <label className="label">
              <span className="label-text">Price</span>
            </label>
            <label className="input-group">
              <input
                type="number"
                name="price"
                defaultValue={price}
                placeholder="Price"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
        </div>

        {/* category row */}
        <div className="md:flex mb-8">
          {/* subcategory */}
          <div className="form-control md:w-1/2">
            <label className="label">
              <span className="label-text">Subcategory</span>
            </label>
            <select
              name="subcategory"
              className="select select-bordered w-full max-w-xs"
              defaultValue={subcategory}
              required
            >
              <option value="Landscape Painting">Landscape Painting</option>
              <option value="Portrait Drawing">Portrait Drawing</option>
              <option value="Watercolour Painting">Watercolour Painting</option>
              <option value="Oil Painting">Oil Painting</option>
              <option value="Charcoal Sketching">Charcoal Sketching</option>
              <option value="Cartoon Drawing">Cartoon Drawing</option>
            </select>
          </div>
          <div className="form-control md:w-1/2 ml-4">
            <label className="label">
              <span className="label-text"> Short Description</span>
            </label>
            <label className="input-group">
              <input
                type="text"
                name="shortDescription"
                defaultValue={shortDescription}
                placeholder="Short Description"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
        </div>

        {/* form supplier row */}
        <div className="md:flex mb-8">
          <div className="form-control md:w-1/2">
            <label className="label">
              <span className="label-text">Rating</span>
            </label>
            <label className="input-group">
              <input
                type="number"
                name="rating"
                defaultValue={rating}
                placeholder="Rating"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
          <div className="form-control md:w-1/2 ml-4">
            <label className="label">
              <span className="label-text">customization</span>
            </label>
            <select
              name="customization"
              className="select select-bordered w-full max-w-xs"
              defaultValue={customization}
              required
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
        {/* form category and details row */}
        <div className="md:flex mb-8">
          <div className="form-control md:w-1/2">
            <label className="label">
              <span className="label-text">Stock Status</span>
            </label>
            <select
              name="stockStatus"
              className="select select-bordered w-full max-w-xs"
              defaultValue={stockStatus}
              required
            >
              <option value="stock">In stock</option>
              <option value="order">Made to Order</option>
            </select>
          </div>
          <div className="form-control md:w-1/2 ml-4">
            <label className="label">
              <span className="label-text">Processing Time</span>
            </label>
            <label className="input-group">
              <input
                type="datetime-local"
                name="processing_time"
                defaultValue={processing_time}
                placeholder="Processing Time"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
        </div>
        {/* form Photo url row */}
        <div className="mb-8">
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Photo URL</span>
            </label>
            <label className="input-group">
              <input
                type="text"
                name="photo"
                defaultValue={photo}
                placeholder="Photo URL"
                className="input input-bordered w-full"
                required
              />
            </label>
          </div>
        </div>
        <input type="submit" value="Save changes" className="button button-primary editor-submit" />
      </form>
    </div>
  );
};

export default UpdateItem;
