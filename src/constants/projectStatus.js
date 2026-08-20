// src/constants/projectStatus.js

export const PROJECT_STATUS = {
  ONGOING: "ongoing",
  COMPLETED: "completed",
};

// ترتيب العرض بالفلاتر (يشمل "الكل")
export const PROJECT_STATUS_FILTERS = ["all", PROJECT_STATUS.ONGOING, PROJECT_STATUS.COMPLETED];

// خيارات select بالأدمن (بدون "الكل")
export const PROJECT_STATUS_OPTIONS = [
  { value: PROJECT_STATUS.ONGOING, ar: "قيد التنفيذ", en: "Ongoing" },
  { value: PROJECT_STATUS.COMPLETED, ar: "مكتمل", en: "Completed" },
];

export const getStatusLabel = (value, lang = "ar") => {
  const found = PROJECT_STATUS_OPTIONS.find((o) => o.value === value);
  return found ? found[lang] : value || "";
};
