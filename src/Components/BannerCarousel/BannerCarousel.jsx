import "./BannerCarousel.css";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const BannerCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "MEGA OFERTAS",
      subtitle: "Até 70% OFF + Frete Grátis",
      primaryBtn: "ATÉ 70% OFF",
      secondaryBtn: "FRETE GRÁTIS",
      bgColor: "#4a7ba7",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "COLEÇÃO VERÃO",
      subtitle: "Novidades exclusivas chegaram",
      primaryBtn: "COMPRAR AGORA",
      secondaryBtn: "VER DETALHES",
      bgColor: "#5d6e8f",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "BLACK FRIDAY ADIANTADA",
      subtitle: "Descontos imperdíveis em tudo",
      primaryBtn: "APROVEITAR",
      secondaryBtn: "CONHECER",
      bgColor: "#36526f",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      title: "PROMOÇÃO ESPECIAL",
      subtitle: "Compre 2 e ganhe desconto",
      primaryBtn: "COMPRE 2",
      secondaryBtn: "SAIBA MAIS",
      bgColor: "#2d3e52",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Muda a cada 5 segundos

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="banner-carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundColor: slide.bgColor }}
          >
            <img src={slide.image} alt={slide.title} className="carousel-image" />
            <div className="carousel-content">
              <h1 className="carousel-title">{slide.title}</h1>
              <p className="carousel-subtitle">{slide.subtitle}</p>
              <div className="carousel-buttons">
                <button className="carousel-btn primary">{slide.primaryBtn}</button>
                <button className="carousel-btn secondary">{slide.secondaryBtn}</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botões de navegação */}
      <button className="carousel-nav prev" onClick={prevSlide} aria-label="Slide anterior">
        <FaChevronLeft />
      </button>
      <button className="carousel-nav next" onClick={nextSlide} aria-label="Próximo slide">
        <FaChevronRight />
      </button>

      {/* Indicadores de slide */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default BannerCarousel;
