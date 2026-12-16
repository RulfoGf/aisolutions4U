import data from '../../Data/aisolutions/servicios.json';
import SectionTitle from '../Common/SectionTitle';

const Servicios = () => {
    return (
        <div className="servcie2 pt100" id="servicios">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 m-auto text-center">
                <div className="heading2">
                  <SectionTitle SubTitle="Servicios" Title="Herramientas de inteligencia para hacer crecer tu negocio"></SectionTitle>
                </div>
              </div>
            </div>

            <div className="space30"></div>
            <div className="row">
            {data.map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div data-aos="zoom-in-up" data-aos-duration="700">
                  <div className={item.addClass}>
                    <div className="icon">
                      <img src={item.icon} alt="" />
                    </div>
                    <a href={item.link} className="arrow" aria-label={item.title}><i className="bi bi-arrow-right"></i></a>
                    <div className="heading2">
                      <h4><a href={item.link}>{item.title}</a></h4>
                      <div className="space16"></div>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
    );
};

export default Servicios;
