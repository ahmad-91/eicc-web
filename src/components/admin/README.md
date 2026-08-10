

# components/admin — البنية

```
components/admin/
├── ZHAAdmin.jsx                 # المكوّن الرئيسي
├── index.js                     # barrel exports
├── constants/
│   └── index.js                 # LIMITS · IMAGE_RULES · VIDEO_RULES · NAV · TITLES
├── utils/
│   ├── fileHandling.js          # blob cache · upload/revoke · validate
│   └── normalizers.js           # normalizeService/Project/Why
├── dialogs/
│   └── ConfirmDeleteDialog.jsx
├── pickers/
│   ├── ImagePicker.jsx          # + ImagePickerModal
│   ├── ImagePickerModal.jsx
│   ├── VideoOnlyPicker.jsx      # + VideoPickerModal
│   ├── VideoPickerModal.jsx
│   ├── MultiImagePickerModal.jsx
│   └── GalleryPicker.jsx
├── forms/
│   ├── Field.jsx
│   ├── TextArea.jsx
│   └── Card.jsx
├── bars/
│   ├── SaveBar.jsx
│   └── ListEditBar.jsx
└── editors/
    ├── HeroEditor.jsx
    ├── AboutFeaturesEditor.jsx
    ├── AboutEditor.jsx
    ├── ContactEditor.jsx
    ├── FeaturesEditor.jsx
    ├── ServicesEditor.jsx
    ├── ProjectsEditor.jsx
    └── WhyEditor.jsx
```

## ملاحظات الاستيراد

المسارات النسبية مكتوبة على افتراض الجذر `src/` التالي:

```
src/
├── api/siteApi.js
├── models/
├── functions/IsVideo.js
├── store/*
└── components/
    ├── admin/                  ← هذا المجلد
    ├── common/{ProtectedRoute,logo}
    └── settings/SiteSettings
```

`SectionBanner` بقي في `components/admin/SectionBanner.jsx` (لم يكن ضمن الملف الأصلي).

إذا اختلف جذر المشروع عندك، عدّل المسارات النسبية في الـ imports
(`../../../api/siteApi` ↔ `@/api/siteApi` إن كان عندك alias).
