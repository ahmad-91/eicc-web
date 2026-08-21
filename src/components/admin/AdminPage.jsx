/**
 * ZHA Admin Panel — ZHAAdmin.jsx
 */
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import "css/admin.css";
import { Copy, RefreshCw, Menu, UserCircle } from "lucide-react";
import { clearAuth, fetchAccount, selectAuthUser } from "store/authSlice";

import { createContactModel } from "../../types/contact";
import { createHeroModel } from "../../types/hero";
import { createAboutModel } from "../../types/about";

import {
  fetchHero,
  updateHero as updateHeroThunk,
  selectHero,
  selectHeroLoading,
  resetHeroStatus,
} from "store/heroSlice";
import {
  fetchAbout,
  updateAbout as updateAboutThunk,
  selectAbout,
  selectAboutLoading,
  resetAboutStatus,
} from "store/aboutSlice";
import {
  fetchContact,
  updateContact as updateContactThunk,
  selectContact,
  selectContactLoading,
  resetContactStatus,
} from "store/contactSlice";
import {
  fetchProjects,
  selectProjects,
  selectProjectsLoading,
  resetProjectsStatus,
} from "store/projectsSlice";
import {
  fetchClients,
  selectClients,
  selectClientsLoading,
  resetClientsStatus,
} from "store/clientsSlice";
import {
  fetchContractors,
  selectContractors,
  selectContractorsLoading,
  resetContractorsStatus,
} from "store/contractorsSlice";
import {
  fetchTeam,
  selectTeamMembers,
  selectTeamGroups,
  selectTeamLoading,
  resetTeamStatus,
} from "store/teamSlice";
import {
  fetchCertifications,
  selectCertifications,
  selectCertificationsLoading,
  resetCertificationsStatus,
} from "store/certificationsSlice";

import { BASE } from "../../api/siteApi";
import ProtectedRoute from "components/common/ProtectedRoute";
import Logo from "components/common/logo";

import { NAV, TITLES } from "./constants";
import { localFileCache } from "./utils/fileHandling";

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
import CertificationsEditor from "./editors/CertificationsEditor";
import AccountSettingsEditor from "./editors/AccountSettingEditor";

const EMPTY_ACCOUNT_FORM = {
  current_password: "",
  recovery_email: "",
  new_password: "",
  new_password_confirmation: "",
};

const INIT_SAVE = {
  hasChanges: false,
  saving: false,
  saved: false,
  error: false,
};

export default function ZHAAdmin() {
  const dispatch = useDispatch();
  const authUser = useSelector(selectAuthUser);

  const heroData = useSelector(selectHero);
  const aboutData = useSelector(selectAbout);
  const contactData = useSelector(selectContact);
  const projects = useSelector(selectProjects);
  const clients = useSelector(selectClients);
  const contractors = useSelector(selectContractors);
  const teamMembers = useSelector(selectTeamMembers);
  const teamGroups = useSelector(selectTeamGroups);
  const certifications = useSelector(selectCertifications);

  const heroLoading = useSelector(selectHeroLoading);
  const aboutLoading = useSelector(selectAboutLoading);
  const contactLoading = useSelector(selectContactLoading);
  const projectsLoading = useSelector(selectProjectsLoading);
  const clientsLoading = useSelector(selectClientsLoading);
  const contractorsLoading = useSelector(selectContractorsLoading);
  const teamLoading = useSelector(selectTeamLoading);
  const certificationsLoading = useSelector(selectCertificationsLoading);

  const [hero, setHero] = useState(createHeroModel({}));
  const [about, setAbout] = useState(createAboutModel({}));
  const [contact, setContact] = useState(createContactModel({}));
  const [account, setAccount] = useState(EMPTY_ACCOUNT_FORM);

  const [active, setActive] = useState("hero");
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState({});

  // ── save states ───────────────────────────────────────────────────────────
  const [heroSaveState, setHeroSaveState] = useState(INIT_SAVE);
  const [aboutSaveState, setAboutSaveState] = useState(INIT_SAVE);
  const [contactSaveState, setContactSaveState] = useState(INIT_SAVE);
  const [projectsSaveState, setProjectsSaveState] = useState(INIT_SAVE);
  const [clientsSaveState, setClientsSaveState] = useState(INIT_SAVE);
  const [contractorsSaveState, setContractorsSaveState] = useState(INIT_SAVE);
  const [teamGroupsState, setTeamGroupsState] = useState(INIT_SAVE);
  const [certificationsSaveState, setCertificationsSaveState] = useState(INIT_SAVE);
  const [accountSaveState, setAccountSaveState] = useState(INIT_SAVE);

  // ── save refs ─────────────────────────────────────────────────────────────
  const heroSaveRef = useRef(null);
  const aboutSaveRef = useRef(null);
  const contactSaveRef = useRef(null);
  const projectsSaveRef = useRef(null);
  const teamGroupsSaveRef = useRef(null);
  const accountSaveRef = useRef(null);

  // ── per-section listBar state ─────────────────────────────────────────────
  const [clientsBar, setClientsBar] = useState(null);
  const [contractorsBar, setContractorsBar] = useState(null);
  const [projectsBar, setProjectsBar] = useState(null);
  const [teamGroupsBar, setTeamGroupsBar] = useState(null);
  const [teamMembersBar, setTeamMembersBar] = useState(null);
  const [certificationsBar, setCertificationsBar] = useState(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ── auto-expand parent group when active child is set ─────────────────────
  useEffect(() => {
    const parentGroup = NAV.find((item) => item.children?.some((c) => c.key === active));
    if (parentGroup && !expandedGroups[parentGroup.key]) {
      setExpandedGroups((prev) => ({ ...prev, [parentGroup.key]: true }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const toggleGroup = (key) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNavChange = (key) => {
    setActive(key);
    setSidebarOpen(false);
  };

  // ── onChange callbacks ────────────────────────────────────────────────────
  const updateHero = useCallback((v) => {
    setHero(v);
    setHeroSaveState((p) => ({ ...p, hasChanges: true, saved: false, error: false }));
  }, []);

  const updateAbout = useCallback((v) => {
    setAbout(v);
    setAboutSaveState((p) => ({ ...p, hasChanges: true, saved: false, error: false }));
  }, []);

  const updateContact = useCallback((v) => {
    setContact(v);
    setContactSaveState((p) => ({ ...p, hasChanges: true, saved: false, error: false }));
  }, []);

  const isAccountEmpty = (v) =>
    !v.current_password && !v.recovery_email && !v.new_password && !v.new_password_confirmation;

  const updateAccount = useCallback((v) => {
    setAccount(v);
    setAccountSaveState((p) => ({ ...p, hasChanges: !isAccountEmpty(v), saved: false, error: false }));
  }, []);

  // ── sync store → local state ──────────────────────────────────────────────
  useEffect(() => { if (heroData)    setHero(createHeroModel(heroData));          }, [heroData]);
  useEffect(() => { if (aboutData)   setAbout(createAboutModel(aboutData));       }, [aboutData]);
  useEffect(() => { if (contactData) setContact(createContactModel(contactData)); }, [contactData]);

  // ── save handlers ─────────────────────────────────────────────────────────
  const handleSaveHero       = useCallback(() => heroSaveRef.current?.(),       []);
  const handleSaveAbout      = useCallback(() => aboutSaveRef.current?.(),      []);
  const handleSaveContact    = useCallback(() => contactSaveRef.current?.(),    []);
  const handleSaveProjects   = useCallback(() => projectsSaveRef.current?.(),   []);
  const handleSaveTeamGroups = useCallback(() => teamGroupsSaveRef.current?.(), []);
  const handleSaveAccount    = useCallback(() => accountSaveRef.current?.(),    []);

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
    localFileCache.forEach((_, url) => { try { URL.revokeObjectURL(url); } catch {} });
    localFileCache.clear();
    setClientsBar(null);
    setContractorsBar(null);
    setProjectsBar(null);
    setTeamGroupsBar(null);
    setTeamMembersBar(null);
    setCertificationsBar(null);
    dispatch(resetHeroStatus());
    dispatch(resetAboutStatus());
    dispatch(resetContactStatus());
    dispatch(resetProjectsStatus());
    dispatch(resetClientsStatus());
    dispatch(resetContractorsStatus());
    dispatch(resetTeamStatus());
    dispatch(resetCertificationsStatus());
    dispatch(fetchHero());
    dispatch(fetchAbout());
    dispatch(fetchContact());
    dispatch(fetchProjects());
    dispatch(fetchClients());
    dispatch(fetchContractors());
    dispatch(fetchTeam());
    dispatch(fetchCertifications());
    dispatch(fetchAccount());
  };

  const exportJson = () => {
    try {
      navigator.clipboard.writeText(
        JSON.stringify({ hero, about, contact, projects, clients, contractors,
          team: { members: teamMembers, groups: teamGroups }, certifications }, null, 2)
      );
      showToast("تم نسخ JSON!");
    } catch {
      showToast("تعذّر النسخ", "error");
    }
  };

  const counts = {
    projects: projects.length,
    clients: clients.length,
    contractors: contractors.length,
    team_members: teamMembers.length,
    team_groups: teamGroups.length,
    certifications: certifications.length,
  };

  // ── flags ─────────────────────────────────────────────────────────────────
  const isHero    = active === "hero";
  const isAbout   = active === "about";
  const isContact = active === "contact";
  const isAccount = active === "account";

  const activeLoading = useMemo(() => ({
    hero: heroLoading, about: aboutLoading, contact: contactLoading,
    projects: projectsLoading, clients: clientsLoading,
    contractors: contractorsLoading,
    team_members: teamLoading,
    team_groups: teamLoading,
    certifications: certificationsLoading,
    account: false,
  })[active] ?? false, [active, heroLoading, aboutLoading, contactLoading,
    projectsLoading, clientsLoading, contractorsLoading, teamLoading, certificationsLoading]);

  const dotSections = {
    hero: heroSaveState.hasChanges, about: aboutSaveState.hasChanges,
    contact: contactSaveState.hasChanges, projects: projectsSaveState.hasChanges,
    clients: clientsSaveState.hasChanges, contractors: contractorsSaveState.hasChanges,
    certifications: certificationsSaveState.hasChanges,
    account: accountSaveState.hasChanges,
  };

  // ── أي listBar نعرضه فوق التاب الحالي ──
  const activeListBar =
    active === "clients"        ? clientsBar :
    active === "contractors"    ? contractorsBar :
    active === "projects"       ? projectsBar :
    active === "team_groups"    ? teamGroupsBar :
    active === "team_members"   ? teamMembersBar :
    active === "certifications" ? certificationsBar :
    null;

  return (
    <ProtectedRoute>
      <div className="adm-root">
        <div className={`adm-sidebar-overlay${sidebarOpen ? " open" : ""}`} onClick={() => setSidebarOpen(false)} />

        {/* ── Sidebar ── */}
        <aside className={`adm-sidebar${sidebarOpen ? " open" : ""}`}>
          <div className="adm-sidebar-logo">
            <div><Logo /></div>
            <div className="adm-sidebar-logo-text">
              <p>لوحة التحكم</p>
             </div>
          </div>

          <div className="adm-nav">
            {NAV.map((item) => {
              if (item.children) {
                const isExpanded = expandedGroups[item.key] ?? item.children.some((c) => c.key === active);
                const isGroupActive = item.children.some((c) => c.key === active);
                const groupCount = item.children.reduce((sum, c) => sum + (counts[c.key] || 0), 0);
                const groupHasChanges = item.children.some((c) => dotSections[c.key]);

                return (
                  <div key={item.key}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.key)}
                      className={`adm-nav-item${isGroupActive ? " active" : ""}`}
                    >
                      <item.icon size={16} style={{ flexShrink: 0, color: item.color }} />
                      <span style={{ flex: 1, textAlign: "right" }}>{item.label}</span>
                      {groupHasChanges && (
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--amber)", flexShrink: 0 }} />
                      )}
                      {groupCount > 0 && <span className="adm-nav-count">{groupCount}</span>}
                      <span style={{ fontSize: 11, flexShrink: 0, transform: isExpanded ? "rotate(0deg)" : "rotate(180deg)", transition: "transform .15s" }}>▲</span>
                    </button>
                    {isExpanded && (
                      <div className="adm-nav-subgroup">
                        {item.children.map((child) => {
                          const childHasChanges = dotSections[child.key] ?? false;
                          return (
                            <button
                              key={child.key}
                              type="button"
                              onClick={() => handleNavChange(child.key)}
                              className={`adm-nav-item adm-nav-item--sub${active === child.key ? " active" : ""}`}
                            >
                              {child.icon && <child.icon size={14} style={{ flexShrink: 0, color: child.color }} />}
                              <span style={{ flex: 1, textAlign: "right" }}>{child.label}</span>
                              {childHasChanges && (
                                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--amber)", flexShrink: 0 }} />
                              )}
                              {counts[child.key] != null && <span className="adm-nav-count">{counts[child.key]}</span>}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button key={item.key}
                  onClick={() => item.key === "logout" ? handleLogout() : handleNavChange(item.key)}
                  className={`adm-nav-item${active === item.key ? " active" : ""}`}
                >
                  <item.icon size={16} style={{ flexShrink: 0, color: item.color }} />
                  <span style={{ flex: 1, textAlign: "right" }}>{item.label}</span>
                  {dotSections[item.key] && (
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--amber)", flexShrink: 0 }} />
                  )}
                  {counts[item.key] != null && <span className="adm-nav-count">{counts[item.key]}</span>}
                </button>
              );
            })}
          </div>

          
        </aside>

        {/* ── Main ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
          <div className="adm-header">
            <button className="adm-menu-btn" onClick={() => setSidebarOpen((v) => !v)}>
              <Menu size={20} />
            </button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p className="adm-header-title">{TITLES[active]}</p>
            </div>
            <div className="adm-header-actions">
              <button onClick={refreshAll} className="adm-btn-secondary" title="تحديث من الخادم">
                <RefreshCw size={14} />
              </button>
              <div className="adm-user-badge sm:hidden md:block">
                <UserCircle size={16} style={{ flexShrink: 0, color: "#3b82f6" }} />
                <span className="adm-user-email">{authUser?.email ?? ""}</span>
              </div>
            </div>
          </div>

          {/* ── Save Bars ── */}
          {isHero    && <SaveBar hasChanges={heroSaveState.hasChanges}    saving={heroSaveState.saving}    saved={heroSaveState.saved}    error={heroSaveState.error}    onSave={handleSaveHero}
            onCancel={() => { if (heroData) setHero(createHeroModel(heroData)); setHeroSaveState((p) => ({ ...p, hasChanges: false, error: false })); }} />}
          {isAbout   && <SaveBar hasChanges={aboutSaveState.hasChanges}   saving={aboutSaveState.saving}   saved={aboutSaveState.saved}   error={aboutSaveState.error}   onSave={handleSaveAbout}
            onCancel={() => { if (aboutData) setAbout(createAboutModel(aboutData)); setAboutSaveState((p) => ({ ...p, hasChanges: false, error: false })); }} />}
          {isContact && <SaveBar hasChanges={contactSaveState.hasChanges} saving={contactSaveState.saving} saved={contactSaveState.saved} error={contactSaveState.error} onSave={handleSaveContact}
            onCancel={() => { if (contactData) setContact(createContactModel(contactData)); setContactSaveState((p) => ({ ...p, hasChanges: false, error: false })); }} />}
          {isAccount && <SaveBar hasChanges={accountSaveState.hasChanges} saving={accountSaveState.saving} saved={accountSaveState.saved} error={accountSaveState.error} onSave={handleSaveAccount}
            onCancel={() => { setAccount(EMPTY_ACCOUNT_FORM); setAccountSaveState((p) => ({ ...p, hasChanges: false, error: false })); }} />}

          {/* ── List Edit Bar للتاب الحالي فقط ── */}
          {activeListBar && <ListEditBar {...activeListBar} />}

          <main className="adm-main">
            {activeLoading && (
              <div className="adm-loading-overlay">
                <div className="adm-loading-spinner" />
                <p style={{ color: "var(--blue)", fontWeight: 700, fontSize: 14 }}>جاري تحميل البيانات...</p>
              </div>
            )}

            {/* ── hero/about/contact/account ── */}
            <div className="adm-main-inner" style={{ display: isHero ? "block" : "none" }}>
              <HeroEditor data={hero} onChange={updateHero} updateHeroThunk={updateHeroThunk}
                dispatch={dispatch} onToast={showToast} onStateChange={setHeroSaveState}
                onSaveRef={(fn) => { heroSaveRef.current = fn; }} />
            </div>
            <div className="adm-main-inner" style={{ display: isAbout ? "block" : "none" }}>
              <AboutEditor data={about} onChange={updateAbout} updateAboutThunk={updateAboutThunk}
                dispatch={dispatch} onToast={showToast} onStateChange={setAboutSaveState}
                onSaveRef={(fn) => { aboutSaveRef.current = fn; }} />
            </div>
            <div className="adm-main-inner" style={{ display: isContact ? "block" : "none" }}>
              <ContactEditor data={contact} onChange={updateContact} updateContactThunk={updateContactThunk}
                dispatch={dispatch} onToast={showToast} onStateChange={setContactSaveState}
                onSaveRef={(fn) => { contactSaveRef.current = fn; }} />
            </div>
            <div className="adm-main-inner" style={{ display: isAccount ? "block" : "none" }}>
              <AccountSettingsEditor data={account} onChange={updateAccount}
                onToast={showToast} onStateChange={setAccountSaveState}
                onSaveRef={(fn) => { accountSaveRef.current = fn; }} />
            </div>

            {/*
              ── clients / contractors / projects / team / certifications ──
              مرندرين دايماً وبنتحكم بالإظهار عبر CSS display فقط،
              هيك ما بيصير unmount لأي واحد فيهم لما تبدّل تاب.
            */}
            <div className="adm-main-inner" style={{ display: active === "projects" ? "block" : "none" }}>
              <ProjectsEditor onBarChange={setProjectsBar} onToast={showToast}
                onStateChange={setProjectsSaveState}
                onSaveRef={(fn) => { projectsSaveRef.current = fn; }} />
            </div>

            <div className="adm-main-inner" style={{ display: active === "clients" ? "block" : "none" }}>
              <ClientsEditor onBarChange={setClientsBar} onToast={showToast}
                onStateChange={setClientsSaveState}
                onSaveRef={() => {}} />
            </div>

            <div className="adm-main-inner" style={{ display: active === "contractors" ? "block" : "none" }}>
              <ContractorsEditor onBarChange={setContractorsBar} onToast={showToast}
                onStateChange={setContractorsSaveState}
                onSaveRef={() => {}} />
            </div>

            <div className="adm-main-inner" style={{ display: active === "team_members" ? "block" : "none" }}>
              <TeamMembersEditor onBarChange={setTeamMembersBar} onToast={showToast} />
            </div>

            <div className="adm-main-inner" style={{ display: active === "team_groups" ? "block" : "none" }}>
              <TeamGroupsEditor
                onToast={showToast}
                onStateChange={setTeamGroupsState}
                onSaveRef={(fn) => { teamGroupsSaveRef.current = fn; }}
                onBarChange={setTeamGroupsBar}
              />
            </div>

            <div className="adm-main-inner" style={{ display: active === "certifications" ? "block" : "none" }}>
              <CertificationsEditor
                onBarChange={setCertificationsBar}
                onToast={showToast}
                onStateChange={setCertificationsSaveState}
                onSaveRef={() => {}}
              />
            </div>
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