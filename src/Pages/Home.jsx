import HeroBanner2 from "../Components/HeroBanner/HeroBanner2";
import Nosotros from "../Components/AiSolutions/Nosotros";
import Servicios from "../Components/AiSolutions/Servicios";
import Nube from "../Components/AiSolutions/Nube";
import PorQue from "../Components/AiSolutions/PorQue";
import Metodologia from "../Components/AiSolutions/Metodologia";
import Clientes from "../Components/AiSolutions/Clientes";
import Testimonios from "../Components/AiSolutions/Testimonios";
import Contacto from "../Components/AiSolutions/Contacto";

const Home = () => {
    return (
        <div className="body2">
            <HeroBanner2
                subTitle="AI Solutions4You"
                title="Crece tu negocio con herramientas de Inteligencia"
                featureList={[
                    "Agentes de IA",
                    "Google Cloud",
                    "Integraciones con Meta",
                    "Transformación digital",
                    "WhatsApp API Provider",
                    "Verificación de identidad",
                    "Tiendas en línea",
                    "Equipo de cómputo",
                    "Marketing digital",
                    "Automatización",
                ]}
                image1="/assets/img/aisolutions/insignia-hero.svg"
                image2="/assets/img/hero/hero2-main-img1.png"
                image3="/assets/img/hero/hero2-main-img2.png"
            ></HeroBanner2>
            <Nosotros></Nosotros>
            <Servicios></Servicios>
            <Nube></Nube>
            <PorQue></PorQue>
            <Metodologia></Metodologia>
            <Clientes></Clientes>
            <Testimonios></Testimonios>
            <Contacto></Contacto>
        </div>
    );
};

export default Home;
