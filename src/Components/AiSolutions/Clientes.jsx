import Slider from "react-slick";
import data from '../../Data/aisolutions/clientes.json';

const Clientes = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        swipeToSlide: true,
        responsive: [
          { breakpoint: 1399, settings: { slidesToShow: 4 } },
          { breakpoint: 1199, settings: { slidesToShow: 3 } },
          { breakpoint: 575, settings: { slidesToShow: 2 } }
        ]
    };

    return (
        <div className="brands6 pt100" id="clientes">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="brands-area-all">
                  <p>Empresas multinacionales, medianas y nuevos emprendimientos confían en nosotros</p>
                  <div className="brands6-slider">
                    <Slider {...settings}>
                    {data.map((item, i) => (
                      <div key={i} className="single-slider brand-image-area">
                        <img src={item.img} alt={item.alt} />
                      </div>
                    ))}
                    </Slider>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Clientes;
