import { useEffect, useState } from "react";
import SectionError from "utils/errorSection";

export default function AsyncWidget({
  loading,
  error,
  skeleton,
  children,
  onRetry,
  dataList,
}) {
  const handleRetry = onRetry ?? (() => window.location.reload());
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (!loading) {
      setInitialLoad(false);
    }
  }, [loading]);

  if ((loading || initialLoad) && !error) return <div className="overflow-x-visible">{skeleton}</div>;

  if (!loading && !initialLoad && error) {
    return (
      <SectionError
        variant="server"
        onRetry={handleRetry}
        onSkip={() => {}}
      />
    );
  }
  if (!loading && !initialLoad && !error && dataList === 0) {
    return (
      <SectionError
        variant="empty"
      />
    );
  }
  return <>{children}</>;
}
