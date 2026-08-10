import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProjectBySlug,
  resetCurrentProject,
  selectCurrentProject,
  selectCurrentProjectLoading,
  selectCurrentProjectError,
} from "store/projectsSlice";
import ProjectDetail from "./ProjectDetail";
import ZhaErrorPage from "pages/ErrorPage";
import AsyncWidget from "utils/AsyncWidget";
 import AOS from "aos";
import "aos/dist/aos.css";
import { ProjectDetailSkeleton } from "skelton/zhaakelton";

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const current = useSelector(selectCurrentProject);
  const loading = useSelector(selectCurrentProjectLoading);
  const error = useSelector(selectCurrentProjectError);

  useEffect(() => {
    AOS.init({ duration: 700, easing: "ease-out-cubic", once: true, offset: 60 });
    AOS.refresh();
  }, []);

  useEffect(() => {
    dispatch(fetchProjectBySlug(slug));
    return () => dispatch(resetCurrentProject());
  }, [slug, dispatch]);

  if (error && !loading && !current) return <ZhaErrorPage variant="gone" />;
function PhotoGallerySkeleton() {
  return (
    <div>
      <div className="relative rounded-[20px] overflow-hidden bg-white dark:bg-darksurface border border-sky/10 dark:border-sky/15 shadow-soft aspect-[4/3]">
        <SkBlock w="100%" h="100%" rounded="0px" />

        {/* أسهم التنقل */}
        <span className="absolute top-1/2 -translate-y-1/2 right-4 w-11 h-11 rounded-full !bg-white/40 dark:!bg-darksurface/40 block" />
        <span className="absolute top-1/2 -translate-y-1/2 left-4 w-11 h-11 rounded-full !bg-white/40 dark:!bg-darksurface/40 block" />

        {/* dots */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-20">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full !bg-white/50 block ${i === 0 ? "w-7" : "w-2.5"}`}
            />
          ))}
        </div>
      </div>

      {/* thumbnails */}
      <div className="grid grid-cols-4 gap-3 mt-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkBlock key={i} w="100%" rounded="12px" style={{ aspectRatio: "1/1" }} />
        ))}
      </div>
    </div>
  );
}

  return (
    <AsyncWidget  loading={loading || !current} error={null} skeleton={<ProjectDetailSkeleton/>}>
      <ProjectDetail
        project={current}
        onBack={() => navigate("/projects")}
      />
    </AsyncWidget>
  );
}