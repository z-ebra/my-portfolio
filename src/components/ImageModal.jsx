export default function ImageModal({ imageUrl, isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[2000] bg-black/80 flex items-center justify-center"
      onClick={onClose} // Click on backdrop to close
    >
      <span 
        className="absolute top-5 right-10 text-white text-5xl font-bold cursor-pointer"
        onClick={onClose}
      >
        &times;
      </span>
      <img
        src={imageUrl}
        alt="Full screen view"
        className="max-w-[90%] max-h-[90%] object-contain"
        onClick={(e) => e.stopPropagation()} // Prevent image click from closing modal
      />
    </div>
  );
}