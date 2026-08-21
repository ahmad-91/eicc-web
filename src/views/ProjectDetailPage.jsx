import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProjectBySlug,
  resetCurrentProject,
  selectCurrentProject,
  selectCurrentProjectLoading,
  selectCurrentProjectError,
} from "store/projectsSlice";
import ProjectDetail from "./ProjectDetail";
import ZhaErrorPage from "views/ErrorPage";
import AsyncWidget from "utils/AsyncWidget";
import "aos/dist/aos.css";
import { ProjectDetailSkeleton } from "skelton/zhaakelton";

export default function ProjectPage() {
  const { slug } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const current = useSelector(selectCurrentProject);
  const loading = useSelector(selectCurrentProjectLoading);
  const error = useSelector(selectCurrentProjectError);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { default: AOS } = await import("aos");
      if (cancelled) return;
      AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 60 });
      AOS.refresh();
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!slug) return;
    dispatch(fetchProjectBySlug(slug));
    return () => dispatch(resetCurrentProject());
  }, [slug, dispatch]);

  if (error && !loading && !current) return <ZhaErrorPage variant="gone" />;

  return (
    <AsyncWidget loading={loading || !current} error={null} skeleton={<ProjectDetailSkeleton />}>
      <ProjectDetail
        project={current}
        onBack={() => router.push("/projects")}
      />
    </AsyncWidget>
  );
}
