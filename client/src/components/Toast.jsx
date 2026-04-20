export default function Toast({ notification, onClose }) {
  if (!notification) {
    return null;
  }

  return (
    <div className={`toast ${notification.type}`}>
      <div>
        <p className="toast-title">{notification.type === 'error' ? 'Attention needed' : 'Success'}</p>
        <p className="toast-message">{notification.message}</p>
      </div>
      <button className="icon-button ghost" type="button" onClick={onClose}>
        <span className="material-symbols-outlined">close</span>
      </button>
    </div>
  );
}
