// src/components/sections/ClientsMarqueeSection.tsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import AsyncWidget from "utils/AsyncWidget";
import { MarqueeSkeleton } from "skelton/zhaakelton";
import { SectionHeading } from "components/common/SectionHeading";
import {
  fetchClients,
  selectClients,
  selectClientsLoading,
  selectClientsError,
  selectClientsStatus,
} from "store/clientsSlice";
import ClientsSection from "./clients";

export default function ClientsMarqueeSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const clients = useSelector(selectClients);
  const clientsLoading = useSelector(selectClientsLoading);
  const clientsError = useSelector(selectClientsError);
  const clientsStatus = useSelector(selectClientsStatus);

  useEffect(() => {
    if (clientsStatus === "idle") dispatch(fetchClients());
  }, [clientsStatus, dispatch]);

const items = clients.map((c) => ({
  id: `c-${c.id}`,
  name: c.translations?.[lang]?.name ?? c.translations?.ar?.name ?? c.translations?.en?.name ?? "",
  image: c.image ?? null,
}));
  return (
    <section className="bg-white dark:bg-darkbg">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              <em>{t("clientsSection.titleEm")}</em> 
             </>
          }
          desc={""}
          align="center"
        />
      </div>

      <AsyncWidget
        loading={clientsLoading}
        error={clientsError}
        dataList={items.length}
        skeleton={<MarqueeSkeleton />}
      >
        <ClientsSection direction="right" clients={items} textOnly />
      </AsyncWidget>
    </section>
  );
}