import SectionError from "utils/errorSection";

function isPending(status, loading) {
  if (status != null && status !== "") {
    return status === "idle" || status === "loading";
  }
  return Boolean(loading);
}

export default function AsyncWidget({
  loading,
  status,
  error,
  skeleton,
  children,
  onRetry,
  dataList,
}) {
  const handleRetry = onRetry ?? (() => window.location.reload());
  const pending = isPending(status, loading);

  if (pending && !error) {
    return (
      <div className="overflow-x-visible" aria-busy="true" aria-live="polite">
        {skeleton}
      </div>
    );
  }

  if (!pending && error) {
    return (
      <SectionError
        variant="server"
        onRetry={handleRetry}
        onSkip={() => {}}
      />
    );
  }

  if (!pending && !error && dataList === 0) {
    return (
      <SectionError
        variant="empty"
      />
    );
  }

  return <>{children}</>;
}
