import { Link } from "react-router-dom";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const exhibitions = [
  {
    title: "Art that feels like home.",
    description: "Discover original paintings, thoughtful sketches, and the artists bringing Bangladesh's creative spirit to life.",
    image: "/landscapePainting.jpg",
    category: "A place for original art",
  },
  {
    title: "Stories in every stroke.",
    description: "From vivid watercolours to expressive charcoal, find a piece that speaks to you.",
    image: "/WatercolourPainting.jpg",
    category: "Made by local artists",
  },
  {
    title: "Meet your next favourite.",
    description: "Browse the gallery, connect with makers, and bring something meaningful into your space.",
    image: "/PortraitDrawing.jpg",
    category: "Collect with intention",
  },
];

const Slider = () => (
  <section className="hero-gallery" aria-label="Featured artwork">
    <Swiper
      loop
      effect="fade"
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation
      modules={[Autoplay, EffectFade, Navigation, Pagination]}
      className="gallery-swiper"
    >
      {exhibitions.map((slide, index) => (
        <SwiperSlide key={slide.title}>
          <div className="hero-slide" style={{ backgroundImage: `url("${slide.image}")` }}>
            <div className="hero-shade" />
            <div className="hero-copy">
              <p className="hero-kicker">{slide.category}</p>
              <h1>{slide.title}</h1>
              <p className="hero-description">{slide.description}</p>
              <Link to="/allItems" className="button button-light">
                Explore the collection <span aria-hidden="true">↗</span>
              </Link>
              <span className="hero-count">0{index + 1} <span>/ 0{exhibitions.length}</span></span>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);

export default Slider;
