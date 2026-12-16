import data from '../../Data/aisolutions/metodologia.json';
import SectionTitle from '../Common/SectionTitle';

const Metodologia = () => {
    return (
        <div className="servcie2 pt100" id="metodologia">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 m-auto text-center">
                <div className="heading2">
                  <SectionTitle SubTitle="Cómo trabajamos" Title="Analizamos las áreas que mueven tu crecimiento"></SectionTitle>
                </div>
              </div>
            </div>

            <div className="space30"></div>
            <div className="row">
            {data.map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div data-aos="zoom-in-up" data-aos-duration="700">
                  <div className="servcie2-box">
                    <div className="heading2">
                      <span className="span">{item.num}</span>
                      <div className="space10"></div>
                      <h4 style={{ color: '#fff' }}>{item.title}</h4>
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

export default Metodologia;
