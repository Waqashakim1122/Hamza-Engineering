import Image from 'next/image';

export default function Industries() {
  const industries = [
    { 
      id: 1, 
      name: 'Automotive', 
      icon: '/icons/automotive.svg',
      description: 'Precision manufacturing solutions for automotive components and assemblies'
    },
    { 
      id: 2, 
      name: 'Oil & Gas', 
      icon: '/icons/oil-gas.svg',
      description: 'Robust equipment for upstream, midstream and downstream operations'
    },
    { 
      id: 3, 
      name: 'Heavy Machinery', 
      icon: '/icons/heavy-machinery.svg',
      description: 'Industrial machinery and equipment manufacturing systems'
    },
    { 
      id: 4, 
      name: 'Industrial Equipment', 
      icon: '/icons/industrial.svg',
      description: 'Custom solutions for industrial plant equipment manufacturing'
    },
  ];

  return (
    <section className="industries">
      <div className="industries__container">
        <div className="section-header">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">
            Providing specialized industrial solutions across key sectors with precision engineering 
            and innovative manufacturing technologies.
          </p>
        </div>
        
        <div className="industries__grid">
          {industries.map((industry) => (
            <div key={industry.id} className="industries__card">
              <div className="industries__icon-wrapper">
                <Image
                  src={industry.icon}
                  alt={`${industry.name} icon`}
                  width={80}
                  height={80}
                  className="industries__icon"
                  priority={industry.id <= 2}
                />
              </div>
              <h3 className="industries__name">{industry.name}</h3>
              <p className="industries__description">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}