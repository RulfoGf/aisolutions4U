const Nosotros = () => {
    return (
        <div className="about2" id="nosotros">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="about2-images">
                  <div className="image1" data-aos="zoom-in-right" data-aos-duration="800">
                    <img src="/assets/img/aisolutions/2.jpg" alt="" />
                  </div>
                  <div className="image2 image-anime">
                    <img src="/assets/img/aisolutions/3.jpg" alt="" />
                  </div>
                  <div className="image3" data-aos="zoom-in-left" data-aos-duration="900">
                    <img src="/assets/img/aisolutions/1.jpg" alt="" />
                  </div>
                  <div className="counter-box" data-aos="flip-left" data-aos-duration="700">
                    <h3>+20</h3>
                    <p>Años de <br /> experiencia</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="heading2">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700"><img src="/assets/img/icons/span2.png" alt="" /> Sobre nosotros</span>
                  <h2 className="title tg-element-title">Transformamos tu marketing y tu tecnología en valor real para tus clientes</h2>
                  <div className="space16"></div>
                  <p data-aos="fade-up-left" data-aos-duration="700">Somos una agencia generadora de demanda que combina estrategia digital con herramientas de inteligencia artificial. Nos integramos a tu equipo para que tu marca llegue a la audiencia correcta y convierta a las personas interesadas en clientes.</p>
                  <div className="space16"></div>
                  <p data-aos="fade-up-left" data-aos-duration="800">Analizamos, evaluamos y ejecutamos el contenido de cada canal, porque entender cómo responde tu audiencia en cada uno es la base para crecer.</p>

                  <div className="space30"></div>
                  <div className="row">
                    <div className="col-6 col-md-3"><h3 style={{ color: '#fff' }}>+200k</h3><p>Seguidores adquiridos</p></div>
                    <div className="col-6 col-md-3"><h3 style={{ color: '#fff' }}>+33%</h3><p>Ventas</p></div>
                    <div className="col-6 col-md-3"><h3 style={{ color: '#fff' }}>+10</h3><p>Clientes</p></div>
                    <div className="col-6 col-md-3"><h3 style={{ color: '#fff' }}>20</h3><p>Certificaciones</p></div>
                  </div>

                  <div className="space30"></div>
                  <div className="button" data-aos="fade-up-left" data-aos-duration="800">
                    <a className="theme-btn2" href="/#contacto">Pide una llamada <span className="arrow1"><i className="bi bi-arrow-right"></i></span><span className="arrow2"><i className="bi bi-arrow-right"></i></span></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Nosotros;
