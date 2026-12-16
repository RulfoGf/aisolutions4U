import parse from 'html-react-parser';

const SectionTitle = ({Title,SubTitle}) => {
    return (
        <div>
            <span className="span"><img src="/assets/img/aisolutions/logo-icono.png" alt="" style={{ height: 22, width: "auto", verticalAlign: "middle" }} /> {parse(SubTitle)}</span>
            <h2 className="title tg-element-title">{parse(Title)}</h2>   
        </div>
    );
};

export default SectionTitle;