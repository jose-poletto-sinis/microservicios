import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <h1>Contenidos CMS</h1>
      <p>Microservicio de gestión de contenidos</p>
      
      <nav style={{ marginTop: "20px" }}>
        <h2>Módulos disponibles:</h2>
        <ul>
          <li><Link to="/contenidos">Gestión de Contenidos</Link></li>
          <li><Link to="/categorias">Gestión de Categorías</Link></li>
          <li><Link to="/plantillas">Gestión de Plantillas</Link></li>
        </ul>
      </nav>
    </div>
  );
}

