export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="loader" role="status">
      <div className="spinner" />
      <div>{label}</div>
    </div>
  );
}
