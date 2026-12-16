const Nube = () => {
    return (
        <div className="about2 pt100" id="nube">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="heading2">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700"><img src="/assets/img/aisolutions/logo-icono.png" alt="" style={{ height: 22, width: "auto", verticalAlign: "middle" }} /> Nube, integraciones y transformación digital</span>
                  <h2 className="title tg-element-title">Te asesoramos y lo implementamos: de la estrategia a la nube</h2>
                  <div className="space16"></div>
                  <p>No solo recomendamos: diseñamos la solución, la implementamos y la dejamos funcionando con tu equipo.</p>
                  <div className="space20"></div>
                  <div className="nube-lista">
                    <div className="nube-item">
                      <h4 style={{ color: '#fff' }}>Google Cloud</h4>
                      <p>Migración de aplicaciones y datos, infraestructura escalable, analítica e inteligencia artificial sobre tu información.</p>
                    </div>
                    <div className="nube-item">
                      <h4 style={{ color: '#fff' }}>Integraciones con Meta</h4>
                      <p>WhatsApp Business Platform, Instagram y Messenger conectados a tu CRM, tu tienda en línea y tus procesos de venta.</p>
                    </div>
                    <div className="nube-item">
                      <h4 style={{ color: '#fff' }}>Transformación digital</h4>
                      <p>Diagnóstico, hoja de ruta, implementación y acompañamiento para que la tecnología se traduzca en ventas y eficiencia.</p>
                    </div>
                  </div>
                  <div className="space30"></div>
                  <a className="theme-btn2" href="/#contacto">Platiquemos tu proyecto <span className="arrow1"><i className="bi bi-arrow-right"></i></span><span className="arrow2"><i className="bi bi-arrow-right"></i></span></a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="nube-badge" data-aos="zoom-in-up" data-aos-duration="700">
                  <img src="/assets/img/aisolutions/google-cloud-partner.png" alt="Google Cloud Partner" />
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Nube;
