export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, danger = true }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-spotify-darker border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-slide-up">
        <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
        <p className="text-spotify-light-gray text-sm mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="btn-secondary py-2 px-4 text-sm"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className={`font-bold py-2 px-4 rounded-lg text-sm transition-all duration-200 hover:scale-105 active:scale-95 ${
              danger
                ? 'bg-red-600 hover:bg-red-500 text-white'
                : 'bg-spotify-green hover:bg-spotify-green-light text-black'
            }`}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
