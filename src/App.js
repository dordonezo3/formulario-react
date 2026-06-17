import { useState } from "react";

function App() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const [errorCorreo, setErrorCorreo] = useState("");
  const [errorPassword, setErrorPassword] = useState("");

  const validarCorreo = (valor) => {
    setCorreo(valor);

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(valor)) {
      setErrorCorreo("Correo inválido");
    } else {
      setErrorCorreo("");
    }
  };

  const validarPassword = (valor) => {
    setPassword(valor);

    if (valor.length < 8) {
      setErrorPassword(
        "La contraseña debe tener mínimo 8 caracteres"
      );
    } else {
      setErrorPassword("");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Formulario React</h2>

      <div className="mb-3">
        <label className="form-label">
          Nombre
        </label>

        <input
          type="text"
          className="form-control"
          value={nombre}
          onChange={(e) =>
            setNombre(e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Correo
        </label>

        <input
          type="email"
          className="form-control"
          value={correo}
          onChange={(e) =>
            validarCorreo(e.target.value)
          }
        />

        {errorCorreo && (
          <small className="text-danger">
            {errorCorreo}
          </small>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">
          Contraseña
        </label>

        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) =>
            validarPassword(e.target.value)
          }
        />

        {errorPassword && (
          <small className="text-danger">
            {errorPassword}
          </small>
        )}
      </div>

      <button className="btn btn-primary">
        Enviar
      </button>

    </div>
  );
}

export default App;