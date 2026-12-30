import { useState } from "react";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import { apiFetch, readApiResponse } from "../../lib/api";
import { uploadArtworkImage } from "../../lib/cloudinary";

const AddItems = () => {
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleAddCoffee = async (event) => {
    event.preventDefault();

    const form = event.target;
    if (!imageFile) {
      await Swal.fire("Choose an artwork image", "Upload a JPG, PNG, or WebP image before saving.", "info");
      return;
    }

    setUploading(true);
    try {
      const photo = await uploadArtworkImage(imageFile);
      const newItem = {
        name: form.name.value,
        price: form.price.value,
        subcategory: form.subcategory.value,
        shortDescription: form.shortDescription.value,
        rating: form.rating.value,
        customization: form.customization.value,
        stockStatus: form.stockStatus.value,
        photo,
        processing_time: form.processing_time.value,
      };
      await readApiResponse(await apiFetch("/items", {
        method: "POST",
        body: JSON.stringify(newItem),
      }));
      form.reset();
      setImageFile(null);
      await Swal.fire({
        title: "Success!",
        text: "Item added successfully.",
        icon: "success",
        confirmButtonText: "Cool",
      });
    } catch (error) {
      await Swal.fire("Unable to add artwork", error.message, "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <Helmet>
        <title>
          BD Art Gallery | Add Item
        </title>
      </Helmet>
      <div className="editor-card">
        <p className="eyebrow">YOUR STUDIO</p>
        <h2>Add a piece to the gallery</h2>
        <form onSubmit={handleAddCoffee} className="editor-form">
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
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select Your category
                </option>
                <option value="Landscape Painting">Landscape Painting</option>
                <option value="Portrait Drawing">Portrait Drawing</option>
                <option value="Watercolour Painting">
                  Watercolour Painting
                </option>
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
                defaultValue=""
                required
              >
                <option value="" disabled>
                  customization ?
                </option>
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
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Available ?
                </option>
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
                  placeholder="Processing Time"
                  className="input input-bordered w-full"
                  required
                />
              </label>
            </div>
          </div>
          {/* artwork image upload */}
          <div className="mb-8">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text" id="photo-label">Artwork image</span>
              </label>
              <input
                type="file"
                id="photo"
                name="photo"
                aria-labelledby="photo-label"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setImageFile(event.target.files?.[0] || null)}
                className="image-upload-input"
                required
              />
              <span className="image-upload-help">JPG, PNG, or WebP · up to 10 MB</span>
              {imageFile && <span className="image-upload-name">{imageFile.name}</span>}
            </div>
          </div>
          <button type="submit" disabled={uploading} className="button button-primary editor-submit">
            {uploading ? "Uploading image and saving..." : "Add artwork"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItems;
