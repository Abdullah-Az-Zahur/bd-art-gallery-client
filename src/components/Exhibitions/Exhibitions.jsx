import { Link } from "react-router-dom";

const styles = [
  { title: "Landscapes", image: "/landscapePainting.jpg", note: "Quiet scenes, vivid places" },
  { title: "Watercolour", image: "/WatercolourPainting.jpg", note: "Colour with a lighter touch" },
  { title: "Portraits", image: "/PortraitDrawing.jpg", note: "People, presence, personality" },
];

const Exhibitions = () => (
  <section className="style-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">A FEW WAYS TO EXPLORE</p>
        <h2>Every medium has <em>a mood.</em></h2>
      </div>
      <Link to="/allItems" className="text-link">Browse the gallery <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="style-grid">
      {styles.map((style) => (
        <Link key={style.title} to="/allItems" className="style-card">
          <img src={style.image} alt="" loading="lazy" />
          <span className="style-caption">
            <strong>{style.title}</strong>
            <span>{style.note}</span>
          </span>
          <span className="style-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Exhibitions;
