/**
 * ZHA Admin Panel — ZHAAdmin.jsx
 */
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import "css/admin.css";
import { Copy, RefreshCw, Menu, ChevronDown } from "lucide-react";
import { clearAuth, fetchAccount, updateAccount as updateAccountThunk } from "store/authSlice";

import { createContactModel } from "../../types/contact";
import { createHeroModel } from "../../types/hero";
import { createAboutModel } from "../../types/about";

import {
  fetchHero, updateHero as updateHeroThunk, selectHero,
   selectHeroLoading,
} from "store/heroSlice";
import {
  fetchAbout, updateAbout as updateAboutThunk, selectAbout, selectAboutLoading,
} from "store/aboutSlice";
import {
  fetchContact, updateContact as updateContactThunk, selectContact, selectContactLoading,
} from "store/contactSlice";
 import { fetchProjects, selectProjects, selectProjectsLoading } from "store/projectsSlice";
 import { fetchClients, selectClients, selectClientsLoading } from "store/clientsSlice";
 import { fetchContractors, selectContractors, selectContractorsLoading } from "store/contractorsSlice";
 import { fetchTeam, selectTeamMembers, selectTeamGroups, selectTeamLoading } from "store/teamSlice";
  
import { BASE, deleteFile } from "../../api/siteApi";
import ProtectedRoute from "components/common/ProtectedRoute";
import Logo from "components/common/logo";

import { LIMITS, NAV, TITLES, SIMPLE_SECTIONS } from "./constants";
import { isServerUrl, uploadLocalUrl, localFileCache } from "./utils/fileHandling";

import SaveBar from "./bars/SaveBar";
import ListEditBar from "./bars/ListEditBar";

import HeroEditor from "./editors/HeroEditor";
import AboutEditor from "./editors/AboutEditor";
import ContactEditor from "./editors/ContactEditor";
 import ProjectsEditor from "./editors/ProjectsEditor";
 import ClientsEditor from "./editors/ClientsEditor";
 import ContractorsEditor from "./editors/ContractorsEditor";
 import TeamMembersEditor from "./editors/TeamEditor";
 import TeamGroupsEditor from "./editors/TeamGroupEditor";
 import AccountSettingsEditor from "./editors/AccountSettingEditor";

const EMPTY_ACCOUNT_FORM = {
  current_password: "",
  recovery_email: "",
  new_password: "",
  new_password_confirmation: "",
};

export default function ZHAAdmin() {
  const dispatch = useDispatch();

  const heroData    = useSelector(selectHero);
  const aboutData   = useSelector(selectAbout);
  const contactData = useSelector(selectContact);
   const projects    = useSelector(selectProjects);
   const clients     = useSelector(selectClients);
   const contractors = useSelector(selectContractors);
   const teamMembers = useSelector(selectTeamMembers);
   const teamGroups  = useSelector(selectTeamGroups);
 
  const heroLoading     = useSelector(selectHeroLoading);
  const aboutLoading    = useSelector(selectAboutLoading);
  const contactLoading  = useSelector(selectContactLoading);
   const projectsLoading = useSelector(selectProjectsLoading);
   const clientsLoading  = useSelector(selectClientsLoading);
   const contractorsLoading = useSelector(selectContractorsLoading);
   const teamLoading     = useSelector(selectTeamLoading);
 
  const [hero,    setHero]    = useState(createHeroModel({}));
  const [about,   setAbout]   = useState(createAboutModel({}));
  const [contact, setContact] = useState(createContactModel({}));
  const [account, setAccount] = useState(EMPTY_ACCOUNT_FORM);

  const heroPendingDeletes  = useRef([]);
  const aboutPendingDeletes = useRef([]);

  const [active,      setActive]      = useState("hero");
  const [toast,       setToast]       = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [listBar,     setListBar]     = useState(null);
   const [teamSubTab,  setTeamSubTab]  = useState("members");
   const [teamExpanded, setTeamExpanded] = useState(false);

   const [clientsHeroBar, setClientsHeroBar] = useState(null);
const [contractorsHeroBar, setContractorsHeroBar] = useState(null); 


  const [saveState, setSaveState] = useState({
    hero:    { hasChanges: false, saving: false, saved: false, error: false },
    about:   { hasChanges: false, saving: false, saved: false, error: false },
    contact: { hasChanges: false, saving: false, saved: false, error: false },
    account: { hasChanges: false, saving: false, saved: false, error: false },
  });

  // ✅ حالة حفظ خاصة بمجموعات الفريق، بنفس شكل saveState لباقي الأقسام
  const [teamGroupsState, setTeamGroupsState] = useState({
    hasChanges: false, saving: false, saved: false, error: false,
  });
  const teamGroupsSaveRef = useRef(null);

  const contactValidateRef = useRef(null);
  const accountValidateRef = useRef(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);
 
  const handleNavChange = (key) => {
    setActive(key); setListBar(null); setSidebarOpen(false);
  };

  const handleTeamNavClick = () => {
    setTeamExpanded((prev) => {
      const next = !prev;
      if (next) {
        setActive("team");
        setTeamSubTab("members");
        setListBar(null);
        setSidebarOpen(false);
      }
      return next;
    });
  };

  const handleTeamSubTabChange = (tab) => {
    setActive("team");
    setTeamSubTab(tab);
    if (tab === "groups") setListBar(null);
    setSidebarOpen(false);
  };

  const markChanged = (section) =>
    setSaveState((prev) => ({ ...prev, [section]: { ...prev[section], hasChanges: true, saved: false, error: false } }));

  const updateHero    = useCallback((v) => { setHero(v);    markChanged("hero");    }, []);
  const updateAbout   = useCallback((v) => { setAbout(v);   markChanged("about");   }, []);
  const updateContact = useCallback((v) => { setContact(v); markChanged("contact"); }, []);
  const updateAccount = useCallback((v) => { setAccount(v); markChanged("account"); }, []);

  const heroOnRemove  = useCallback((url) => { if (isServerUrl(url)) heroPendingDeletes.current.push(url); }, []);
  const aboutOnRemove = useCallback((url) => { if (isServerUrl(url)) aboutPendingDeletes.current.push(url); }, []);
  const contactValidateRefFn = useCallback((fn) => { contactValidateRef.current = fn; }, []);
  const accountValidateRefFn = useCallback((fn) => { accountValidateRef.current = fn; }, []);

  useEffect(() => { if (heroData)    setHero(createHeroModel(heroData));       }, [heroData]);
  useEffect(() => { if (aboutData)   setAbout(createAboutModel(aboutData));    }, [aboutData]);
  useEffect(() => { if (contactData) setContact(createContactModel(contactData)); }, [contactData]);

  const handleSaveSection = async (section) => {
    const thunkMap = {
      hero:    updateHeroThunk,
      about:   updateAboutThunk,
      contact: updateContactThunk,
      account: updateAccountThunk,
    };

    if (section === "account" && accountValidateRef.current) {
      const errs = accountValidateRef.current();
      if (Object.keys(errs).length > 0) {
        const firstError = Object.values(errs)[0];
        showToast(`⚠️ ${firstError}`, "warn");
        return;
      }
    }

    if (section === "contact" && contactValidateRef.current) {
      const ok = contactValidateRef.current();
      if (!ok) { showToast("⚠️ صحح الأخطاء قبل الحفظ", "warn"); return; }
    }

    setSaveState((prev) => ({ ...prev, [section]: { hasChanges: true, saving: true, saved: false, error: false } }));

    try {
      let payload;
      let willLogout = false;

      if (section === "hero") {
         const heroDescLen = (hero.description || "").length;
        if (heroDescLen > LIMITS.heroDescription.max) {
          showToast(`⚠️ وصف الواجهة تجاوز الحد الأقصى (${LIMITS.heroDescription.max} حرف)`, "warn");
          setSaveState((prev) => ({ ...prev, hero: { ...prev.hero, saving: false } }));
          return;
        }
        const [image, video] = await Promise.all([uploadLocalUrl(hero.image), uploadLocalUrl(hero.video)]);
        payload = {
          ...hero,
          image,
          video,
          video_autoplay: hero.videoAutoplay,
        };

      } else if (section === "about") {
        const featureTitles = (about.features || []).map((f) => f.title?.trim()).filter(Boolean);
        if (new Set(featureTitles).size !== featureTitles.length) {
          showToast("⚠️ يوجد ميزتان بنفس العنوان", "warn");
          setSaveState((prev) => ({ ...prev, about: { ...prev.about, saving: false } }));
          return;
        }
        const aboutDescLen = (about.description || "").length;
        if (aboutDescLen > LIMITS.aboutDescription.max) {
          showToast(`⚠️ وصف الشركة تجاوز الحد الأقصى (${LIMITS.aboutDescription.max} حرف)`, "warn");
          setSaveState((prev) => ({ ...prev, about: { ...prev.about, saving: false } }));
          return;
        }
        for (let i = 0; i < (about.features || []).length; i++) {
          const fLen = (about.features[i].description || "").length;
          if (fLen > LIMITS.aboutFeatureDescription.max) {
            showToast(`⚠️ وصف الميزة #${i + 1} تجاوز الحد الأقصى (${LIMITS.aboutFeatureDescription.max} حرف)`, "warn");
            setSaveState((prev) => ({ ...prev, about: { ...prev.about, saving: false } }));
            return;
          }
        }
        const vmLabels = { vision: "الرؤية", mission: "الرسالة", message: "القيم" };
        for (const [key, label] of Object.entries(vmLabels)) {
          if ((about[key]?.description || "").length > 200) {
            showToast(`⚠️ وصف ${label} تجاوز الحد الأقصى (200 حرف)`, "warn");
            setSaveState((prev) => ({ ...prev, about: { ...prev.about, saving: false } }));
            return;
          }
        }

        const [img1, visionImg, missionImg, valuesImg] = await Promise.all([
          uploadLocalUrl(about.images?.[0]),
          uploadLocalUrl(about.vision_image),
          uploadLocalUrl(about.mission_image),
          uploadLocalUrl(about.values_image),
        ]);
        const images = [...(about.images || [null, null, null, null])];
        images[0] = img1;
        payload = {
          ...about,
          image1: img1,
          images,
          vision_image:  visionImg,
          mission_image: missionImg,
          values_image:  valuesImg,
        };

      } else if (section === "contact") {
        payload = {
          ...contact,
          work_hours1: contact.workHours1,
          work_hours2: contact.workHours2,
          whatsapp_phone: contact.whatsappPhone,
        };

      } else if (section === "account") {
        payload = { current_password: account.current_password };
        if (account.recovery_email?.trim()) payload.recovery_email = account.recovery_email.trim();
        if (account.new_password) {
          payload.new_password = account.new_password;
          payload.new_password_confirmation = account.new_password_confirmation;
          willLogout = true;
        }
      }

      await dispatch(thunkMap[section](payload)).unwrap();

      if (section === "hero") {
        const finalUrls = new Set([payload.image, payload.video].filter(Boolean));
        const toDelete = heroPendingDeletes.current.filter((u) => !finalUrls.has(u));
        if (toDelete.length > 0)
          await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
        heroPendingDeletes.current = [];
      } else if (section === "about") {
        const finalUrls = new Set([payload.image1, payload.image2, payload.video].filter(Boolean));
        const toDelete = aboutPendingDeletes.current.filter((u) => !finalUrls.has(u));
        if (toDelete.length > 0)
          await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
        aboutPendingDeletes.current = [];
      }

      setSaveState((prev) => ({ ...prev, [section]: { hasChanges: false, saving: false, saved: true, error: false } }));
      showToast(`تم حفظ ${TITLES[section]} بنجاح ✅`);

      if (section === "account") {
        setAccount(EMPTY_ACCOUNT_FORM);
        if (willLogout) {
          showToast("تم تغيير كلمة المرور — سيتم تسجيل خروجك الآن", "success");
          setTimeout(() => { dispatch(clearAuth()); }, 2000);
        }
      }

      setTimeout(() => setSaveState((prev) => ({ ...prev, [section]: { ...prev[section], saved: false } })), 3000);
    } catch (e) {
      setSaveState((prev) => ({ ...prev, [section]: { hasChanges: true, saving: false, saved: false, error: true } }));
      showToast(`فشل الحفظ: ${e.message}`, "error");
    }
  };

  // ✅ حفظ مجموعات الفريق عبر نفس زر الـ SaveBar العلوي
  const handleSaveTeamGroups = useCallback(() => {
    teamGroupsSaveRef.current?.();
  }, []);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("zha_admin_token");
      await fetch(`${BASE}/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
    } catch {}
    dispatch(clearAuth());
  };

  const refreshAll = () => {
    heroPendingDeletes.current = [];
    aboutPendingDeletes.current = [];
    localFileCache.forEach((_, url) => { try { URL.revokeObjectURL(url); } catch {} });
    localFileCache.clear();
    setListBar(null);
    dispatch(fetchHero()); dispatch(fetchAbout()); dispatch(fetchContact());
      dispatch(fetchProjects());
      dispatch(fetchClients());
      dispatch(fetchContractors());
      dispatch(fetchTeam());
      dispatch(fetchAccount());
  };

  const exportJson = () => {
    try {
      navigator.clipboard.writeText(JSON.stringify({ hero, about, contact, projects, clients, contractors, team: { members: teamMembers, groups: teamGroups } }, null, 2));
      showToast("تم نسخ JSON!");
    } catch { showToast("تعذّر النسخ", "error"); }
  };

  const counts = {
    projects: projects.length,
    clients: clients.length,
    contractors: contractors.length,
    team: teamMembers.length + teamGroups.length,
  };
  const isSimple = SIMPLE_SECTIONS.includes(active);
  const isTeamGroups = active === "team" && teamSubTab === "groups";
  const handleBarChange = useCallback((barProps) => { setListBar(barProps); }, []);
const handleClientsHeroBarChange = useCallback((barProps) => { setClientsHeroBar(barProps); }, []);
const handleContractorsHeroBarChange = useCallback((barProps) => { setContractorsHeroBar(barProps); }, []);



  const activeLoading = useMemo(() => ({
    hero:        heroLoading,
    about:       aboutLoading,
    contact:     contactLoading,
     projects:    projectsLoading,
     clients:     clientsLoading,
     contractors: contractorsLoading,
     team:        teamLoading,
     account:     false,
   }[active] ?? false), [active, heroLoading, aboutLoading, contactLoading,
   projectsLoading, clientsLoading, contractorsLoading, teamLoading]);

  const sections = useMemo(() => ({
    hero: (
      <HeroEditor data={hero} onChange={updateHero} onRemove={heroOnRemove} />
    ),
    about: (
      <AboutEditor data={about} onChange={updateAbout} onRemove={aboutOnRemove} />
    ),
    contact: (
      <ContactEditor data={contact} onChange={updateContact} onValidateRef={contactValidateRefFn} />
    ),
     projects:    <ProjectsEditor onBarChange={handleBarChange} onToast={showToast} />,
clients: <ClientsEditor onBarChange={handleBarChange} onToast={showToast} onHeroBarChange={handleClientsHeroBarChange}   />,
contractors: <ContractorsEditor onBarChange={handleBarChange} onToast={showToast} onHeroBarChange={handleContractorsHeroBarChange}  />,  
   team: teamSubTab === "members"
       ? <TeamMembersEditor onBarChange={handleBarChange} onToast={showToast} />
       : (
         <TeamGroupsEditor
           onToast={showToast}
           onStateChange={setTeamGroupsState}
           onSaveRef={(fn) => { teamGroupsSaveRef.current = fn; }}
         />
       ),
     account: (
       <AccountSettingsEditor data={account} onChange={updateAccount} onValidateRef={accountValidateRefFn} />
     ),
   }), [hero, about, contact, account, updateHero, updateAbout, updateContact, updateAccount,
   heroOnRemove, aboutOnRemove, contactValidateRefFn, accountValidateRefFn, handleBarChange, showToast, teamSubTab]);

  const headerTitle = active === "team"
    ? (teamSubTab === "members" ? "أعضاء الفريق" : "مجموعات الفريق")
    : TITLES[active];

    const isClientsListMode = active === "clients" && !listBar?.onBack;
const isContractorsListMode = active === "contractors" && !listBar?.onBack;
  return (
    <ProtectedRoute>
      <div className="adm-root">
        <div className={`adm-sidebar-overlay${sidebarOpen ? " open" : ""}`} onClick={() => setSidebarOpen(false)} />

        <aside className={`adm-sidebar${sidebarOpen ? " open" : ""}`}>
          <div className="adm-sidebar-logo">
            <div className=" "><Logo /></div>
            <div className="adm-sidebar-logo-text">
              <p>لوحة التحكم</p><p>ZHA Admin Panel</p>
            </div>
          </div>
          <div className="adm-nav">
            {NAV.map((item) => {
              const { key, label, emoji, subTabs } = item;

              if (subTabs) {
                const isOpenSection = active === "team";
                return (
                  <div key={key}>
                    <button
                      onClick={handleTeamNavClick}
                      className={`adm-nav-item${isOpenSection ? " active" : ""}`}
                    >
                      <span style={{ fontSize: 16, flexShrink: 0 }}>{emoji}</span>
                      <span style={{ flex: 1, textAlign: "right" }}>{label}</span>
                      {counts[key] != null && <span className="adm-nav-count">{counts[key]}</span>}
                      <ChevronDown
                        size={14}
                        style={{
                          flexShrink: 0,
                          transition: "transform 0.15s ease",
                          transform: teamExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      />
                    </button>

                    {teamExpanded && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 2, paddingRight: 14, marginTop: 2 }}>
                        {subTabs.map((sub) => (
                          <button
                            key={sub.key}
                            onClick={() => handleTeamSubTabChange(sub.key)}
                            className={`adm-nav-item${isOpenSection && teamSubTab === sub.key ? " active" : ""}`}
                            style={{ fontSize: 13, padding: "8px 10px" }}
                          >
                            <span style={{ fontSize: 14, flexShrink: 0 }}>{sub.emoji}</span>
                            <span style={{ flex: 1, textAlign: "right" }}>{sub.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button key={key}
                  onClick={() => key === "logout" ? handleLogout() : handleNavChange(key)}
                  className={`adm-nav-item${active === key ? " active" : ""}`}
                  style={key === "logout" ? { color: "rgba(239,68,68,0.7)" } : {}}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{emoji}</span>
                  <span style={{ flex: 1, textAlign: "right" }}>{label}</span>
                  {SIMPLE_SECTIONS.includes(key) && saveState[key]?.hasChanges && (
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--amber)", flexShrink: 0 }} />
                  )}
                  {counts[key] != null && <span className="adm-nav-count">{counts[key]}</span>}
                </button>
              );
            })}
          </div>
          <div className="adm-sidebar-footer">
            <div className="adm-sidebar-tip">
              <strong style={{ color: "var(--sky)" }}>ZHA Admin</strong><br />كل بيانات الموقع من هنا
            </div>
            <button onClick={exportJson} className="adm-btn-secondary" style={{ width: "100%", marginTop: 6 }}>
              <Copy size={14} /> نسخ JSON للتشخيص
            </button>
          </div>
        </aside>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
          <div className="adm-header">
            <button className="adm-menu-btn" onClick={() => setSidebarOpen((v) => !v)}><Menu size={20} /></button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p className="adm-header-title">{headerTitle}</p>
             </div>
            <div className="adm-header-actions">
              <button onClick={refreshAll} className="adm-btn-secondary" title="تحديث من الخادم"><RefreshCw size={14} /></button>
              <div className="adm-user-badge sm:hidden md:block">
                <span style={{ fontSize: 16, flexShrink: 0 }}>👤</span>
                <span className="adm-user-email">admin@zha.com</span>
              </div>
            </div>
          </div>

          {isSimple && (
            <SaveBar hasChanges={saveState[active].hasChanges} saving={saveState[active].saving}
              saved={saveState[active].saved} error={saveState[active].error}
              onSave={() => handleSaveSection(active)} />
          )}
{isClientsListMode && clientsHeroBar && (
  <SaveBar
    hasChanges={clientsHeroBar.hasChanges}
    saving={clientsHeroBar.saving}
    saved={clientsHeroBar.saved}
    error={clientsHeroBar.error}
    onSave={clientsHeroBar.onSave}
    onAdd={listBar?.onAdd}
    addLabel={listBar?.addLabel}
  />
)}
{isContractorsListMode && contractorsHeroBar && (
  <SaveBar
    hasChanges={contractorsHeroBar.hasChanges}
    saving={contractorsHeroBar.saving}
    saved={contractorsHeroBar.saved}
    error={contractorsHeroBar.error}
    onSave={contractorsHeroBar.onSave}
    onAdd={listBar?.onAdd}
    addLabel={listBar?.addLabel}
  />
)}



 
          {/* ✅ نفس شريط الحفظ العلوي لكن لقسم مجموعات الفريق */}
          {isTeamGroups && (
            <SaveBar hasChanges={teamGroupsState.hasChanges} saving={teamGroupsState.saving}
              saved={teamGroupsState.saved} error={teamGroupsState.error}
              onSave={handleSaveTeamGroups} />
          )}

          {!isSimple && active !== "team" && listBar && <ListEditBar {...listBar} />}
          {active === "team" && teamSubTab === "members" && listBar && <ListEditBar {...listBar} />}
          {!isSimple && !listBar?.onBack && active !== "clients" && active !== "contractors"  && listBar && (
            <ListEditBar {...listBar} />
          )}

         
          <main className="adm-main">
            {activeLoading && (
              <div className="adm-loading-overlay">
                <div className="adm-loading-spinner" />
                <p style={{ color: "var(--blue)", fontWeight: 700, fontSize: 14 }}>جاري تحميل البيانات...</p>
              </div>
            )}
            <div className="adm-main-inner">{sections[active]}</div>
          </main>
        </div>

        {toast && (
          <div className={`adm-toast ${toast.type}`}>
            {toast.type === "error" ? "❌" : toast.type === "warn" ? "⚠️" : "✅"} {toast.msg}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}