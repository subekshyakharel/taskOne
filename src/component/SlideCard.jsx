import React, { useState } from "react";

const SlideCard = ({
  bgClass = "",
  text = [],
  images = [],
  textClass = "",
  imageClass = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className={`slide-card ${bgClass}`}>
      <div className="cutout cutout-left"></div>
      <div className="cutout cutout-right"></div>
      {text.length > 0 && (
        <p className={`slide-card-text ${textClass}`}>{text[currentIndex]}</p>
      )}

      <button
        type="button"
        className="slide-card-arrow slide-card-arrow-left"
        onClick={handlePrev}
      >
        ←
      </button>

      <button
        type="button"
        className="slide-card-arrow slide-card-arrow-right"
        onClick={handleNext}
      >
        →
      </button>

      {images.length > 0 && (
        <img
          src={images[currentIndex]}
          alt="slide"
          className={`slide-card-image ${imageClass}`}
        />
      )}
    </div>
  );
};

export default SlideCard;
