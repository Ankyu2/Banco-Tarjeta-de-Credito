import { useState } from "react";
import CreditCard from "../CreditCard/CreditCard";
import Modal from "../Modal/Modal";
import "./Formulario.css";

export default function Formulario() {

  // Estados
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [tipo, setTipo] = useState("estandar");
  const [credito, setCredito] = useState(500);
  const [genero, setGenero] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [curp, setCurp] = useState("");
  const [rfc, setRfc] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [acepta, setAcepta] = useState(false);
  const [autorizado, setAutorizado] = useState(false);

  const [errores, setErrores] = useState({});

  // Función de validación para email
  const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Función de validación por campo
  const validarCampo = (campo, valor) => {
    let mensaje = "";

    switch (campo) {
      //Maneja que el campo no esté vacío y no tenga solo espacios, en caso de tenerlo asigna manda el error
      //trim elimina espacios al inicio y al final para evitar valores vacíos como "   "
      case "nombre":
        if (!valor.trim()) mensaje = "Nombre es requerido";
        break;

      case "apellido":
        if (!valor.trim()) mensaje = "Apellido es requerido";
        break;

      // Para teléfono, se asegura de que no esté vacío y tenga exactamente 10 dígitos
      case "telefono":
        if (!valor) mensaje = "Teléfono es requerido";
        else if (valor.length < 10) mensaje = "Teléfono incompleto (10 dígitos)";
        break;

      case "email":
        if (!valor) mensaje = "Email es requerido";
        else if (!validarEmail(valor)) mensaje = "Email inválido";
        break;

      case "genero":
        if (!valor) mensaje = "Selecciona un género";
        break;
    }

    // Maneja los estados de errores, agregando o eliminando mensajes segun el usario corrija los campos
    setErrores((prev) => {
      const nuevos = { ...prev };
      if (mensaje) nuevos[campo] = mensaje;
      else delete nuevos[campo];
      return nuevos;
    });
  };

  // TELÉFONO (Elimina caracteres no numéricos utilizando  una expresión regular y limita a 10 dígitos)
  const manejarTelefono = (e) => {
    const valor = e.target.value.replace(/\D/g, "").slice(0, 10);
    setTelefono(valor);
    validarCampo("telefono", valor);
  };

  // VALIDACIÓN FINAL
  const validarFormulario = () => {
    validarCampo("nombre", nombre);
    validarCampo("apellido", apellido);
    validarCampo("telefono", telefono);
    validarCampo("email", email);
    validarCampo("genero", genero);

    return Object.keys(errores).length === 0;
  };

  // Al marcar el checkbox valida el formulario; 
  // si es válido abre el modal, si no lo desmarca, y al desmarcarlo solo actualiza el estado
  const manejarCheckbox = (e) => {
    if (e.target.checked) {
      if (validarFormulario()) {
        setMostrarModal(true);
      } else {
        e.target.checked = false;
      }
    } else {
      setAcepta(false);
    }
  };

  return (
    <div className="formulario-container">

      <CreditCard
        nombre={nombre}
        apellido={apellido}
        tipo={tipo}
        credito={credito}
      />

      <form className="form" onSubmit={(e) => e.preventDefault()}>

        <h3 className="title">Solicita tu tarjeta</h3>

        {/* NOMBRE */}
        <div className="input-group">
          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => {
              const valor = e.target.value;
              setNombre(valor);
              validarCampo("nombre", valor);
            }}
            className={errores.nombre ? "error-input" : ""}
          />
          {errores.nombre && <span className="mensaje-error">{errores.nombre}</span>}
        </div>

        {/* APELLIDO */}
        <div className="input-group">
          <input
            placeholder="Apellido"
            value={apellido}
            onChange={(e) => {
              const valor = e.target.value;
              setApellido(valor);
              validarCampo("apellido", valor);
            }}
            className={errores.apellido ? "error-input" : ""}
          />
          {errores.apellido && <span className="mensaje-error">{errores.apellido}</span>}
        </div>

        {/* TIPO TARJETA */}
        {/* Cada input radio representa un tipo de tarjeta, al cambiar se actualiza el estado y se limpia el error correspondiente */}
        <div className="glass-radio-group">
          <input
            type="radio"
            name="plan"
            id="glass-silver"
            checked={tipo === "estandar"}
            onChange={() => setTipo("estandar")}
          />
          <label htmlFor="glass-silver">Estándar</label>

          <input
            type="radio"
            name="plan"
            id="glass-gold"
            checked={tipo === "gold"}
            onChange={() => setTipo("gold")}
          />
          <label htmlFor="glass-gold">Gold</label>

          <input
            type="radio"
            name="plan"
            id="glass-platinum"
            checked={tipo === "platino"}
            onChange={() => setTipo("platino")}
          />
          <label htmlFor="glass-platinum">Platino</label>

          <div className="glass-glider"></div>
        </div>

        {/* SLIDER */}
        {tipo !== "platino" && (
          <input
            type="range"
            min={tipo === "estandar" ? 500 : 25000}
            max={tipo === "estandar" ? 25000 : 200000}
            value={credito}
            onChange={(e) => setCredito(Number(e.target.value))}
          />
        )}

        {/* GÉNERO */}
        <div className={`genero ${genero}`}>
          <label>
            <input
              type="radio"
              name="g"
              onChange={() => {
                setGenero("hombre");
                validarCampo("genero", "hombre");
              }}
            /> Hombre
          </label>

          <label>
            <input
              type="radio"
              name="g"
              onChange={() => {
                setGenero("mujer");
                validarCampo("genero", "mujer");
              }}
            /> Mujer
          </label>

          <label>
            <input
              type="radio"
              name="g"
              onChange={() => {
                setGenero("otro");
                validarCampo("genero", "otro");
              }}
            /> Otro
          </label>
        </div>
        {errores.genero && <span className="mensaje-error">{errores.genero}</span>}

        {/* TELÉFONO */}
        <div className="input-group">
          <input
            placeholder="Teléfono (10 dígitos)"
            value={telefono}
            onChange={manejarTelefono}
            className={errores.telefono ? "error-input" : ""}
          />
          {errores.telefono && <span className="mensaje-error">{errores.telefono}</span>}
        </div>

        {/* EMAIL */}
        <div className="input-group">
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => {
              const valor = e.target.value;
              setEmail(valor);
              validarCampo("email", valor);
            }}
            className={errores.email ? "error-input" : ""}
          />
          {errores.email && <span className="mensaje-error">{errores.email}</span>}
        </div>

        {/* CURP */}
        <div className="input-group">
          <input
            placeholder="CURP"
            value={curp}
            onChange={(e) => setCurp(e.target.value.toUpperCase())}
          />
        </div>

        {/* RFC */}
        <div className="input-group">
          <input
            placeholder="RFC"
            value={rfc}
            onChange={(e) => setRfc(e.target.value.toUpperCase())}
          />
        </div>

        {/* CHECKBOX */}
        <label className="checkbox-solicitar">
          <input
            type="checkbox"
            checked={acepta}
            onChange={manejarCheckbox}
          />
          Solicitar Tarjeta - Acepto revisión de historial crediticio
        </label>

      </form>

      {/* MODAL */}
      {mostrarModal && (
        <Modal
          setMostrarModal={setMostrarModal}
          setAutorizado={setAutorizado}
          setAcepta={setAcepta}
        />
      )}

    </div>
  );
}
