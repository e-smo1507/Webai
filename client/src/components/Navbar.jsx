
import { useState } from 'react';
import './Navbar.css';

function Navbar() {

  // State for mobile menu
  const [menuOpen, setMenuOpen] = useState(false);

  // State for dropdown menu
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Navigation links
  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Services', link: '#services' },
    { name: 'Pricing', link: '#pricing' },
    { name: 'AI Skills', link: '#ai-skills' }
  ];

  // Production dropdown items
  const productionItems = [
    '2D Animation',
    '3D Animation',
    '3D Modeling'
  ];

  // Solutions dropdown items
  const solutionItems = [
    'Web Development',
    'Software Development',
    'Mobile App Development',
    'Digital Marketing'
  ];

  // Toggle dropdown
  const toggleDropdown = (name) => {
    setActiveDropdown(
      activeDropdown === name ? null : name
    );
  };

  // Close mobile navigation
  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  return (

    <header className="navbar">

      <div className="nav-container">

        {/* BRAND LOGO */}

        <a href="#home" className="brand" onClick={closeMenu}>

          <div className="brand-icon">
            W
          </div>

          <div className="brand-text">
            <h2>webAI</h2>
            <span>TECH SOLUTION</span>
          </div>

        </a>


        {/* HAMBURGER BUTTON */}

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>


        {/* NAVIGATION LINKS */}

        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>

          {navLinks.map((item) => (

            <a
              key={item.name}
              href={item.link}
              className="nav-link"
              onClick={closeMenu}
            >
              {item.name}
            </a>

          ))}


          {/* PRODUCTION DROPDOWN */}

          <div className="dropdown">

            <button
              className="nav-link dropdown-trigger"
              onClick={() => toggleDropdown('production')}
              aria-expanded={activeDropdown === 'production'}
            >
              Production <span>⌄</span>
            </button>

            {activeDropdown === 'production' && (

              <div className="dropdown-menu">

                {productionItems.map((item) => (

                  <a
                    href="#services"
                    key={item}
                    onClick={closeMenu}
                  >
                    {item}
                  </a>

                ))}

              </div>

            )}

          </div>


          {/* SOLUTIONS DROPDOWN */}

          <div className="dropdown">

            <button
              className="nav-link dropdown-trigger"
              onClick={() => toggleDropdown('solutions')}
              aria-expanded={activeDropdown === 'solutions'}
            >
              Solutions <span>⌄</span>
            </button>

            {activeDropdown === 'solutions' && (

              <div className="dropdown-menu">

                {solutionItems.map((item) => (

                  <a
                    href="#services"
                    key={item}
                    onClick={closeMenu}
                  >
                    {item}
                  </a>

                ))}

              </div>

            )}

          </div>


          {/* CTA BUTTON */}

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Let's Talk <span>↗</span>
          </a>

        </nav>

      </div>

    </header>

  );

}

export default Navbar;
