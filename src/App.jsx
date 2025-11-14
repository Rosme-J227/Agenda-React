import { useEffect, useState } from "react";
import { getContacts, addContact } from "./api";
import headerIcon from "../imagenes/circulo.png";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefono: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getContacts().then((data) => {
      setContacts(data);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    if (!form.nombre || !form.apellido || !form.telefono) return;

    await addContact(form);

    setContacts([...contacts, form]);

    setForm({
      nombre: "",
      apellido: "",
      telefono: ""
    });
  };

  return (
    <div className="container">
      <header className="agenda-header">
        <img src={headerIcon} className="header-icon" />
        <h1>Agenda Web Version en React</h1>
      </header>

      <div className="main-content-flex">
        <div className="form-section">
          <h3>Agregar Contacto</h3>

          <label>Nombre</label>
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
          />

          <label>Apellido</label>
          <input
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
          />

          <label>Teléfono</label>
          <input
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
          />

          <button className="primary-button" onClick={handleSubmit}>
            Guardar
          </button>
        </div>

        <div className="list-section">
          <h3>Contactos</h3>

          {loading ? (
            <div id="load-message">Cargando contactos...</div>
          ) : (
            <ul id="contact-list">
              {contacts.map((c, i) => (
                <li key={i} className="contact-item">
                  <p><strong>Nombre:</strong> {c.nombre}</p>
                  <p><strong>Apellido:</strong> {c.apellido}</p>
                  <p><strong>Teléfono:</strong> {c.telefono}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <footer>
        <div className="footer-icon-container"></div>
      </footer>
    </div>
  );
}

export default App;
