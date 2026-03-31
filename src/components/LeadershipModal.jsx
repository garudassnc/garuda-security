import { GOLD } from "../data/constants";

// ── Leadership Modal Component ────────────────────────────────────────────────
function LeadershipModal({ leader, onClose }) {
  if (!leader) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("leadership-modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="leadership-modal-backdrop" onClick={handleBackdropClick}>
      <div className="leadership-modal">
        {/* Close Button */}
        <button
          className="leadership-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="leadership-modal-content">
          {/* Profile Image */}
          <div className="leadership-modal-image">
            <img src={leader.image} alt={leader.name} />
          </div>

          {/* Profile Header */}
          <div className="leadership-modal-header">
            <h2 className="leadership-modal-title">{leader.title}</h2>
            <h3 className="leadership-modal-name">{leader.name}</h3>
            <p className="leadership-modal-role">{leader.role}</p>
          </div>

          {/* Professional Sections */}
          <div className="leadership-modal-sections">
            {leader.sections.map((section, sectionIdx) => (
              <div key={sectionIdx} className="leadership-section-group">
                <h4 className="leadership-section-heading">
                  {section.heading}
                </h4>

                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="leadership-section-item">
                    {item.subheading && (
                      <h5 className="leadership-subsection-heading">
                        {item.subheading}
                      </h5>
                    )}

                    {item.duration && (
                      <p className="leadership-duration">{item.duration}</p>
                    )}

                    {item.details && (
                      <ul className="leadership-bullet-list">
                        {item.details.map((detail, detailIdx) => (
                          <li key={detailIdx} className="leadership-bullet-point">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadershipModal;
