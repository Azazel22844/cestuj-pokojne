export default function Toast({ message }) {
  // Región role="status" je stále v DOM, aby čítačky obrazovky oznámili zmenu textu.
  return (
    <div role="status" aria-live="polite">
      {message && <div className="toast">{message}</div>}
    </div>
  );
}
