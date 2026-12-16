import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
export default function Header1({ variant }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [isSticky, setIsSticky] = useState();
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > prevScrollPos) {
        setIsSticky('cs-gescout_sticky'); // Scrolling down
      } else if (currentScrollPos !== 0) {
        setIsSticky('cs-gescout_show cs-gescout_sticky'); // Scrolling up
      } else {
        setIsSticky();
      }
      setPrevScrollPos(currentScrollPos); // Update previous scroll position
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll); // Cleanup the event listener
    };
  }, [prevScrollPos]);

  return (
    <div className='header-area2 header_nav_03'>
    <header
      className={`cs_site_header cs_style_1 ${
        variant ? variant : ''
      } cs_sticky_header cs_site_header_full_width ${
        mobileToggle ? 'cs_mobile_toggle_active' : ''
      } ${isSticky ? isSticky : ''}`}
    >
      <div className="cs_top_header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="pera">
                <p><i className="bi bi-graph-up-arrow" aria-hidden="true" style={{ marginRight: 10 }}></i> Te asesoramos y lo implementamos: tecnología que conecta y vende más</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cs_main_header cs_accent_bg">
        <div className="container">
          <div className="cs_main_header_in">

            <div className="cs_main_header_left">
              <Link className="cs_site_branding" to="/">
                <img src="/assets/img/aisolutions/logo-icono.png" alt="AI Solutions4You" style={{ height: 48, width: "auto" }} /><span style={{ marginLeft: 10, fontWeight: 700, fontSize: 20, color: "#0E0836", verticalAlign: "middle" }}>AI Solutions4You</span>
              </Link>
              </div>

              <div className="cs_main_header_center1">
                <div className="cs_nav cs_primary_font fw-medium">
                  <span
                    className={
                      mobileToggle
                        ? 'cs-munu_toggle cs_teggle_active'
                        : 'cs-munu_toggle'
                    }
                    onClick={() => setMobileToggle(!mobileToggle)}
                  >
                    <span></span>
                  </span>
                  <Nav setMobileToggle={setMobileToggle} />
                </div>
            </div>
            <div className="cs_main_header_right header_right_one">

            <div className="header1-buttons">
                    <div className="contact-btn">
                      <div className="icon">
                        <a href="https://wa.me/5215652625387" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa-icono"><i className="bi bi-whatsapp"></i></a>
                      </div>
                      <div className="headding">
                        <p>Escríbenos por WhatsApp</p>
                        <a href="https://wa.me/5215652625387" target="_blank" rel="noopener noreferrer">56 5262 5387</a>
                      </div>
                    </div>
                    <div className="button">
                    <a href="/#contacto" className="theme-btn2">Pide una llamada <span className="arrow1"><i className="bi bi-arrow-right"></i></span><span className="arrow2"><i className="bi bi-arrow-right"></i></span></a>
                    </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </header>
    </div>
    
  );
}
