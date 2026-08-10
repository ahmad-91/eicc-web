import { createFileRoute } from "@tanstack/react-router";

const BASE = "https://api.zhajjali.com/api";
const TTL = 60; // ثانية cache

export const Route = createFileRoute("/api/zha")({
  server: {
    handlers: {
      GET: async () => {
        const fetchOne = (p: string) =>
          fetch(`${BASE}${p}`, { headers: { Accept: "application/json" } })
            .then((r) => (r.ok ? r.json() : null))
            .then((j) => (j && typeof j === "object" && "data" in j ? j.data : j))
            .catch(() => null);

        const [hero, about, services, contact, why] = await Promise.all([
          fetchOne("/hero"),
          fetchOne("/about"),
          fetchOne("/services"),
          fetchOne("/contact"),
          fetchOne("/why"),
        ]);

        return Response.json(
          { hero, about, services: services ?? [], contact, why: why ?? [] },
          {
            headers: {
              "Cache-Control": `public, s-maxage=${TTL}, stale-while-revalidate=300`,
            },
          },
        );
      },
    },
  },
});
