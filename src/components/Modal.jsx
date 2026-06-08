export default function Modal({
  open,
  title,
  children,
  onClose
}) {

  if (!open) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <h2>{title}</h2>

        {children}

        <button
          className="upload-btn"
          onClick={onClose}
        >
          Close
        </button>

      </div>

    </div>
  );
}