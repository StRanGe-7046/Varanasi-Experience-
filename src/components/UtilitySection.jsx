import React, { useState } from "react";
import { useCity } from "../context/CityContext.jsx";
import { activeAudioEngine } from "../utils/audioEngine.js";
import { Search, Phone, Mail, Link as LinkIcon, Clock, MapPin, ListChecks } from "lucide-react";

export const UtilitySection = () => {
  const { activeCity, t, translateObj } = useCity();
  const [searchTerm, setSearchTerm] = useState("");

  const utilities = activeCity.utilities || [];

  // Filter based on search
  const filteredUtilities = utilities.filter((item) => {
    const nameStr = translateObj(item.name).toLowerCase();
    const deptStr = item.department.toLowerCase();
    const searchLower = searchTerm.toLowerCase();
    return nameStr.includes(searchLower) || deptStr.includes(searchLower);
  });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <section id="utilities" className="utility-section">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">{t("navUtilities")}</span>
          <h2 className="section-title">{t("utilityTitle")}</h2>
          <p className="section-subtitle">{t("utilitySubtitle")}</p>
        </header>

        {/* Search Bar */}
        <div className="utility-search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search departments, municipal portals, police commissionerate..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="utility-search-input"
          />
        </div>

        {/* Utilities List Grid */}
        <div className="utility-list-grid">
          {filteredUtilities.map((item, idx) => (
            <div key={idx} className="utility-card">
              <div className="utility-card-header">
                <h3>{translateObj(item.name)}</h3>
                <span className="dept-badge">{item.department}</span>
              </div>

              <div className="utility-details-body">
                <div className="details-row">
                  <Phone size={14} className="gold-icon" />
                  <span>
                    <strong>{t("officePhone")}:</strong> {item.phone} 
                    {item.mobile && ` | CUG: ${item.mobile}`}
                  </span>
                </div>

                <div className="details-row">
                  <Mail size={14} className="gold-icon" />
                  <span>
                    <strong>{t("contactEmail")}:</strong> {item.email}
                  </span>
                </div>

                <div className="details-row">
                  <LinkIcon size={14} className="gold-icon" />
                  <span>
                    <strong>{t("officialWebsite")}:</strong>{" "}
                    <a href={item.website} target="_blank" rel="noopener noreferrer" className="gov-link">
                      {item.website.replace("https://", "")}
                    </a>
                  </span>
                </div>

                <div className="details-row">
                  <Clock size={14} className="gold-icon" />
                  <span>
                    <strong>{t("workingHours")}:</strong> {item.workingHours}
                  </span>
                </div>

                <div className="details-row">
                  <MapPin size={14} className="gold-icon" />
                  <span>
                    <strong>{t("officeAddress")}:</strong> {item.address}
                  </span>
                </div>

                {item.emergency && (
                  <div className="details-row emergency-highlight">
                    <Phone size={14} />
                    <span>
                      <strong>{t("emergencyNo")}:</strong> {item.emergency}
                    </span>
                  </div>
                )}
              </div>

              {/* Collapsible/List of Services */}
              <div className="utility-services-box">
                <h4>
                  <ListChecks size={14} />
                  <span>{t("offeredServices")}</span>
                </h4>
                <ul>
                  {item.services.map((service, sIdx) => (
                    <li key={sIdx}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
