import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import SectionError from "utils/errorSection";

/**
 * AsyncWidget — Wrapper عام بيتحكم بحالات التحميل / الخطأ / العرض
 *
 * Props:
 *  - loading  {boolean}   هل البيانات شغالة تتحمل؟
 *  - error    {any}       رسالة الخطأ أو null
 *  - skeleton {ReactNode} الواجهة الهيكلية وقت التحميل
 *  - children {ReactNode} المحتوى الأصلي لما كل شي تمام
 *  - onRetry  {function}  اختياري — دالة إعادة المحاولة
 */
export default function AsyncWidget({
  loading,
  error,
  skeleton,
  children,
  onRetry,
  dataList,
}) {
  const handleRetry = onRetry ?? (() => window.location.reload()); // ← دايمًا في دالة
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (!loading) {
      setInitialLoad(false);
    }
  }, [loading]);

  if ((loading || initialLoad) && !error) return <div className="overflow-x-visible">{skeleton}</div >;

  if (!loading && !initialLoad && error) {
    return (
      <SectionError
        variant="gone" // غيّره حسب نوع الخطأ
        onRetry={handleRetry}
        onSkip={() => {}}
      />
    );
  }
  if (!loading && !initialLoad && !error && dataList === 0) {
    return (
      <SectionError
        variant="empty" // غيّره حسب نوع الخطأ
      />
    );
  }
  return (
    <>
      
      {children} {skeleton}
    </>
  );
}

AsyncWidget.propTypes = {
  loading: PropTypes.bool.isRequired,
  error: PropTypes.any,
  skeleton: PropTypes.node.isRequired,
  children: PropTypes.node,
  onRetry: PropTypes.func,
};

AsyncWidget.defaultProps = {
  error: null,
  children: null,
  onRetry: null,
};
