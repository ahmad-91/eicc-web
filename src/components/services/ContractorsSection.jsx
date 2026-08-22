// src/components/sections/ContractorsMarqueeSection.tsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import AsyncWidget from "utils/AsyncWidget";
import { MarqueeSkeleton } from "skelton/zhaakelton";
import { SectionHeading } from "components/common/SectionHeading";
import {
  fetchContractors,
  selectContractors,
  selectContractorsLoading,
  selectContractorsError,
  selectContractorsStatus,
} from "store/contractorsSlice";
import ClientsSection from "./clients";

export default function ContractorsMarqueeSection() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const contractors = useSelector(selectContractors);
  const contractorsLoading = useSelector(selectContractorsLoading);
  const contractorsError = useSelector(selectContractorsError);
  const contractorsStatus = useSelector(selectContractorsStatus);

  useEffect(() => {
    if (contractorsStatus === "idle") dispatch(fetchContractors());
  }, [contractorsStatus, dispatch]);

  
const items = contractors.map((c) => ({
  id: `k-${c.id}`,
  name: c.translations?.[lang]?.name ?? c.translations?.ar?.name ?? c.translations?.en?.name ?? "",
  image: c.image ?? null,
}));
  return (
    <section className="bg-white dark:bg-darkbg">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              <em>{t("clientsSection.title")}</em>
            </>
          }
          desc={""}
          align="center"
        />
      </div>

      <AsyncWidget
        loading={contractorsLoading}
        error={contractorsError}
        dataList={items.length}
        skeleton={<MarqueeSkeleton />}
      >
        <ClientsSection direction="left" clients={items} textOnly />
      </AsyncWidget>
    </section>
  );
}