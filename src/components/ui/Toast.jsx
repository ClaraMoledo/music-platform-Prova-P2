import { useEffect, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

// Singleton toast store
let toastListeners = [];
let toastId = 0;

export function showToast(message, type = 'info', duration = 4000) {
  const id = ++toastId;
  toastListeners.forEach(fn => fn({ id, message, type, duration }));
  return id;
}

const icons = {
  success: <CheckCircle size={18} className="text-spotify-green flex-shrink-0" />,
  error: <AlertCircle size={18} className="text-red-400 flex-shrink-0" />,
  warning: <AlertTriangle size={18} className="text-yellow-400 flex-shrink-0" />,
  info: <Info size={18} className="text-blue-400 flex-shrink-0" />,
};

const bgColors = {
  success: 'border-spotify-green/30 bg-spotify-dark',
  error: 'border-red-500/30 bg-spotify-dark',
  warning: 'border-yellow-500/30 bg-spotify-dark',
  info: 'border-blue-500/30 bg-spotify-dark',
};

function Toast({ id, message, type, onRemove }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 10);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onRemove(id), 300);
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border shadow-2xl min-w-[280px] max-w-sm
        transition-all duration-300 ${bgColors[type]}
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      {icons[type]}
      <p className="text-white text-sm flex-1">{message}</p>
      <button
        onClick={handleClose}
        className="text-spotify-light-gray hover:text-white transition-colors flex-shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    setToasts(prev => [...prev, toast]);
    setTimeout(() => removeToast(toast.id), toast.duration);
  }, []);

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  useEffect(() => {
    toastListeners.push(addToast);
    return () => {
      toastListeners = toastListeners.filter(fn => fn !== addToast);
    };
  }, [addToast]);

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onRemove={removeToast} />
      ))}
    </div>
  );
}
