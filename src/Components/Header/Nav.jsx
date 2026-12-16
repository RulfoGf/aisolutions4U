export default function Nav({ setMobileToggle }) {
  const close = () => setMobileToggle(false);
  return (
    <ul className="cs_nav_list fw-medium">
      <li><a href="/" onClick={close}>Inicio</a></li>
      <li><a href="/#nosotros" onClick={close}>Nosotros</a></li>
      <li><a href="/#servicios" onClick={close}>Servicios</a></li>
      <li><a href="/#metodologia" onClick={close}>Metodología</a></li>
      <li><a href="/#clientes" onClick={close}>Clientes</a></li>
      <li><a href="/tienda/" onClick={close}>Tienda</a></li>
      <li><a href="/#contacto" onClick={close}>Contacto</a></li>
    </ul>
  );
}
