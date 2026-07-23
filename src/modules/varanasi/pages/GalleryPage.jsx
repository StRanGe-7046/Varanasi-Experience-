import React, { useState } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin } from "lucide-react";

export const GalleryPage = () => {
  const { activeCity, translateObj, t } = useCity();
  const [filter, setFilter] = useState("all");
  const [activePhoto, setActivePhoto] = useState(null);

  const gallery = activeCity.galleryData || [];

  const filteredGallery = gallery.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const categories = [
    { code: "all", label: "All Photos" },
    { code: "ghats", label: "Sacred Ghats" },
    { code: "temples", label: "Temples" },
    { code: "aarti", label: "Ganga Aarti" },
    { code: "spiritual", label: "Spiritualism" }
  ];

  const handlePhotoClick = (item) => {
    setActivePhoto(item);
    activeAudioEngine.playBell();
  };

  const handleClose = () => {
    setActivePhoto(null);
    activeAudioEngine.playBell();
  };

  return (
    <div className="page-overlay gallery-page-overlay">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">Visual Heritage</span>
          <h2 className="section-title">दीर्घा • Heritage Gallery</h2>
          <p className="section-subtitle">
            A curated photographic tour of Kashi's ghats, rituals, and architecture.
          </p>
        </header>

        {/* Filters */}
        <div className="places-filters">
          {categories.map((cat) => (
            <button
              key={cat.code}
              className={`filter-btn ${filter === cat.code ? "active" : ""}`}
              onClick={() => {
                setFilter(cat.code);
                activeAudioEngine.playBell();
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Layout with real images */}
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="gallery-thumbnail-card"
              onClick={() => handlePhotoClick(item)}
            >
              <div className="gallery-image-area-wrap">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={translateObj(item.title)}
                    className="gallery-thumbnail-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="gallery-image-placeholder">
                    <span className="image-overlay-title">{translateObj(item.title)}</span>
                  </div>
                )}
              </div>
              <div className="gallery-info-bar">
                <span>{translateObj(item.title)}</span>
                <span className="gal-cat-badge">{item.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Photo Viewer with real images */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay gallery-fullscreen-overlay"
              onClick={handleClose}
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="gallery-fullscreen-content"
                onClick={(e) => e.stopPropagation()}
              >
                <button className="modal-close-btn" onClick={handleClose}>
                  <X size={24} />
                </button>

                <div className="fullscreen-inner-grid">
                  <div className="fullscreen-image-area">
                    {activePhoto.image ? (
                      <img
                        src={activePhoto.image}
                        alt={translateObj(activePhoto.title)}
                        className="gallery-fullscreen-img"
                      />
                    ) : (
                      <span>{translateObj(activePhoto.title)}</span>
                    )}
                  </div>
                  <div className="fullscreen-details-area">
                    <div className="details-header">
                      <span className="cat-tag">{activePhoto.category}</span>
                      <h2>{translateObj(activePhoto.title)}</h2>
                      <div className="location-row">
                        <MapPin size={16} className="gold-icon" />
                        <span>{activePhoto.location}</span>
                      </div>
                    </div>
                    <p className="story-paragraph">{translateObj(activePhoto.story)}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GalleryPage;
