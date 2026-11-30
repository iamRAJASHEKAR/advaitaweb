import "./Modal.css";

type ModalProps = {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  /** When true, hide the title bar but still show a top-right close control. */
  hideHeader?: boolean;
};

export function Modal({ children, onClose, title, hideHeader = false }: ModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-content${hideHeader ? " modal-content--no-header" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {hideHeader ? (
          <button
            type="button"
            className="modal-close modal-close--floating"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        ) : (
          <div className="modal-header">
            <h2>{title}</h2>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
