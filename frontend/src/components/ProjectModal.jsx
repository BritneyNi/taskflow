import { useState } from "react";

const COLORS = ["#4f46e5", "#16a34a", "#0ea5e9", "#f59e0b", "#dc2626", "#7c3aed"];

export default function ProjectModal({ onSave, onClose }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name, color });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3>Nuevo proyecto</h3>

        <label>
          Nombre
          <input value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
        </label>

        <label>Color</label>
        <div className="color-options">
          {COLORS.map((c) => (
            <button
              type="button"
              key={c}
              className={`color-dot ${color === c ? "selected" : ""}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Crear
          </button>
        </div>
      </form>
    </div>
  );
}
