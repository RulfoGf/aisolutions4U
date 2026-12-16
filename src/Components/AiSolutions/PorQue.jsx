import data from '../../Data/aisolutions/porque.json';

const PorQue = () => {
    return (
        <div className="solution pt100" id="por-que">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="heading2">
                  <span className="span" data-aos="zoom-in-left" data-aos-duration="700"><img src="/assets/img/icons/span2.png" alt="" /> Tu socio estratégico</span>
                  <h2 className="title tg-element-title">¿Por qué considerarnos tu socio estratégico?</h2>
                  <div className="space16"></div>
                  {data.map((item, i) => (
                    <div key={i} className="item-box" data-aos="fade-right" data-aos-duration="900">
                      <div className="icon">
                        <div>
                          <img src={i % 2 === 0 ? '/assets/img/icons/solution-iocn1.png' : '/assets/img/icons/solution-iocn2.png'} alt="" />
                        </div>
                      </div>
                      <div>
                        <h3 style={{ color: '#fff' }}>{item.title}</h3>
                        <div className="space10"></div>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-6">
                <div className="solution-images">
                  <div className="image1" data-aos="fade-down-right" data-aos-duration="700">
                    <img src="/assets/img/aisolutions/portafolio-2.jpg" alt="" />
                  </div>
                  <div className="image2">
                    <img src="/assets/img/aisolutions/portafolio-1.jpg" alt="" />
                  </div>
                  <div className="image3" data-aos="fade-down-left" data-aos-duration="700">
                    <img src="/assets/img/aisolutions/portafolio-3.jpg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default PorQue;
