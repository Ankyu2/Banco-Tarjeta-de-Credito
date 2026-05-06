import { useEffect } from "react";
import "./Modal.css";

// Modal para solicitar autorización
export default function Modal({ setMostrarModal, setAutorizado, setAcepta }) {

  //  Evitar scroll del fondo al mostrar el modal
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <div
      className="modal-overlay"
      onClick={() => setMostrarModal(false)} // cerrar al hacer click fuera
    >

      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()} // evita cierre al hacer click dentro
      >

        <h2>Autorización de Historial Crediticio</h2>

        <p>
          Aceptas que Banco Atlas consulte tu historial en burós de crédito 
          para analizar tu salud financiera.
        </p>

        <p>
          Esta verificación es necesaria para evaluar tu solicitud de tarjeta 
          de crédito y determinar tu capacidad de pago.
        </p>

        <div className="modal-buttons">

          {/* El botón de aceptar autoriza la consulta y cierra el modal */}
          <button
            className="btn aceptar"
            onClick={() => {
              setAutorizado(true);
              setAcepta(true);
              setMostrarModal(false);
            }}
          >
            Autorizar
          </button>

          {/* El botón de declinar solo cierra el modal sin autorizar */}
          <button
            className="btn cancelar"
            onClick={() => {
              setAutorizado(false);
              setAcepta(false);
              setMostrarModal(false);
            }}
          >
            Declinar
          </button>

        </div>

      </div>
    </div>
  );
}
