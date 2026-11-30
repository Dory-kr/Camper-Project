export default function Loader() {
  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader">
        <span className="loader__spinner" />
        <h2 className="loader__title">Loading tracks...</h2>
        <p className="loader__text">
          Please wait while we fetch the best
          <br />
          travel trucks for you
        </p>
      </div>
    </div>
  );
}