export default function Footer() {

  return (
    <footer className="pie">
      <div className="contenedor">
        <strong>Eventora.</strong>
        <span>Proyecto de Tecnologias Web II · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
