
import './Services.css';

// Service data
const servicesData = [

  {
    id: 1,
    number: '01',
    icon: '⌘',
    title: 'Web Development',
    description:
      'We create modern, responsive and high-performing websites that strengthen your digital presence.',
    tags: ['React', 'Frontend', 'Backend']
  },

  {
    id: 2,
    number: '02',
    icon: '⚙',
    title: 'Software Development',
    description:
      'Custom software solutions designed to simplify business operations and improve productivity.',
    tags: ['Custom Software', 'CRM', 'ERP']
  },

  {
    id: 3,
    number: '03',
    icon: '▣',
    title: 'Mobile App Development',
    description:
      'User-friendly mobile applications that connect your business with customers on the go.',
    tags: ['Android', 'iOS', 'UI/UX']
  },

  {
    id: 4,
    number: '04',
    icon: '✧',
    title: 'Graphic Design & Promotions',
    description:
      'Creative branding and visual experiences that make your business stand out.',
    tags: ['Branding', 'Graphics', 'Creative']
  },

  {
    id: 5,
    number: '05',
    icon: '↗',
    title: 'Digital Marketing',
    description:
      'Strategic digital campaigns that improve online visibility and help businesses reach their audience.',
    tags: ['SEO', 'Social Media', 'PPC']
  },

  {
    id: 6,
    number: '06',
    icon: '◇',
    title: 'E-commerce Development',
    description:
      'Scalable online shopping experiences with smooth navigation and secure shopping functionality.',
    tags: ['Online Store', 'Payments', 'Products']
  }

];


function Services() {

  return (

    <section className="services-section" id="services">

      <div className="services-container">

        {/* SECTION HEADER */}

        <div className="services-header">

          <div className="services-label">
            <span></span>
            WHAT WE DO
          </div>

          <div className="services-heading-row">

            <div>
              <h2>
                Solutions Built for
                <span className="services-gradient">
                  {" "}Your Next Big Move.
                </span>
              </h2>

              <p>
                From powerful websites to intelligent software,
                we create digital solutions that move your
                business forward.
              </p>
            </div>

            <a href="#contact" className="services-header-btn">
              Discuss Your Project ↗
            </a>

          </div>

        </div>


        {/* SERVICE CARDS */}

        <div className="services-grid">

          {servicesData.map((service) => (

            <article
              className="service-card"
              key={service.id}
            >

              <div className="service-card-top">

                <div className="service-icon">
                  {service.icon}
                </div>

                <span className="service-number">
                  {service.number}
                </span>

              </div>


              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>


              {/* SERVICE TECHNOLOGY TAGS */}

              <div className="service-tags">

                {service.tags.map((tag) => (

                  <span key={tag}>
                    {tag}
                  </span>

                ))}

              </div>


              <a href="#contact" className="service-link">

                Explore Service

                <span>↗</span>

              </a>

            </article>

          ))}

        </div>


        {/* BOTTOM CTA */}

        <div className="services-bottom">

          <div>
            <h3>Have an idea? Let's build it together.</h3>

            <p>
              Let's discuss how technology can help
              your business grow.
            </p>
          </div>

          <a href="#contact" className="services-cta">
            Let's Talk
            <span>↗</span>
          </a>

        </div>

      </div>

    </section>

  );

}

export default Services;
