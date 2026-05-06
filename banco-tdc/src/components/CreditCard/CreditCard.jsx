// Componente para mostrar la tarjeta de crédito 
import "./CreditCard.css"; // Estilos de la tarjeta
import logoBanco from "../../assets/logo-banco.png"; // Logo del banco

//funcion que recibe las props para mostrar la tarjeta de crédito
export default function CreditCard({ nombre, apellido, tipo, credito }) {

  // función para determinar el estilo según el tipo de tarjeta
  const obtenerClase = () => {
    if (tipo === "gold") return "gold";
    if (tipo === "platino") return "platino";
    return "red";
  };

  // función para obtener el límite de crédito según el tipo de tarjeta
  const obtenerCredito = () => {
    if (tipo === "platino") return "SIN LIMITE";
    return `$${credito}`;
  };

//html que renderiza los estilos y la información de la tarjeta de crédito
  return (
    //Aqui se obtiene la clase según el tipo de tarjeta
    <div className={`credit-card ${obtenerClase()}`}> 

      <div className="circle1"></div>
      <div className="circle2"></div>

      <div className="head">
        <div className="banco-nombre">Banco Atlas</div>
        <div className="logo-container">
          <img 
            src={logoBanco} 
            alt="Banco Atlas" 
            className="logo-banco"
          />
        </div>
      </div>

      <div className="number">
        <div>1234</div>
        <div>5678</div>
        <div>9123</div>
        <div>4567</div>
      </div>

      <div className="tail">
        <div>
          {nombre || "NOMBRE"} {apellido || "APELLIDO"}
        </div>

        <div className="exp">
          Crédito:
          <span className="exp-date"> {obtenerCredito()}</span>
        </div>
      </div>
    </div>
  );
}