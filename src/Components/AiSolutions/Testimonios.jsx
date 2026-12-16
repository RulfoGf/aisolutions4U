import Slider from 'react-slick';
import data from '../../Data/aisolutions/testimonios.json';
import SectionTitle from '../Common/SectionTitle';

const Testimonios = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        swipeToSlide: true,
        responsive: [
          { breakpoint: 1399, settings: { slidesToShow: 2 } },
          { breakpoint: 991, settings: { slidesToShow: 1 } }
        ]
    };

    return (
        <div className="testimonial2 pt100 pb40" id="testimonios">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 m-auto text-center">
                <div className="heading2">
                  <SectionTitle SubTitle="Testimonios" Title="Lo que dicen nuestros clientes"></SectionTitle>
                </div>
              </div>
            </div>

            <div className="space60"></div>
            <div className="row">
              <div className="tes2-slider cs_slider_gap_10" data-aos="fade-up" data-aos-duration="700">
                <Slider {...settings}>
                {data.map((item, i) => (
                  <div key={i} className="single-slider">
                    <div className="icon">
                      <img src="/assets/img/icons/tes2-icon.png" alt="" />
                    </div>
                    <p className="pera">{item.desc}</p>
                    <div className="bottom-area">
                      <div className="author">
                        <a>{item.name}</a>
                        <div style={{ fontSize: 14, color: '#C9C2F0', marginTop: 4 }}>{item.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Testimonios;
