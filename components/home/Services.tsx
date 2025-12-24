export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Complete Resin Plants',
      description: 'Turnkey resin synthesis systems with oil heating, condensers, and filtration for epoxy, polyester, and alkyd production.',
    },
    {
      id: 2,
      title: 'Polymer Processing Plants',
      description: 'Advanced batch-operated systems with steam heating and PLC control for high-quality polymer manufacturing.',
    },
    {
      id: 3,
      title: 'Horizontal & Vertical Bead Mills',
      description: 'High-efficiency wet grinding equipment with capacities up to 4000 L/h and super high-speed dispersion.',
    },
    {
      id: 4,
      title: 'High-Speed & Vacuum Dispersers',
      description: 'FDH, FDZ, and lab dispersers for precise mixing, emulsifying, and dispersing of high-viscosity materials.',
    },
    {
      id: 5,
      title: 'Movable & Storage Tanks',
      description: 'Stainless steel movable tanks with mirror-polished finish and bottom discharge for safe storage and transfer.',
    },
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-main-title">Our Core Capabilities</h2>
          <p className="services-intro">
            Engineered solutions designed for precision, durability, and maximum efficiency in industrial manufacturing.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-item">
              <div className="service-content">
                <h3 className="service-name">{service.title}</h3>
                <p className="service-details">{service.description}</p>
                <a href="#" className="service-link">
                  Learn more
                  <svg className="link-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3.5 8H12.5M12.5 8L9 4.5M12.5 8L9 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}