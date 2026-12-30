// ==========================================
// USER ROLES
// ==========================================

export const ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  MUHTAMIM: "muhtamim",
  TEACHER: "teacher",
  ACCOUNTANT: "accountant",
  HOSTEL_WARDEN: "hostel_warden",
  LIBRARIAN: "librarian",
  STUDENT: "student",
  PARENT: "parent",
  DONOR: "donor",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

// ==========================================
// PERMISSION GENERATOR
// ==========================================

const createPermissions = <T extends string>(module: T) => ({
  VIEW: `${module}.view` as const,
  CREATE: `${module}.create` as const,
  UPDATE: `${module}.update` as const,
  DELETE: `${module}.delete` as const,
  EXPORT: `${module}.export` as const,
});

// ==========================================
// MODULE PERMISSIONS
// ==========================================

export const PERMISSIONS = {
  DASHBOARD: {
    VIEW: "dashboard.view",
  },

  ADMISSIONS: {
    ...createPermissions("admissions"),
    APPROVE: "admissions.approve",
    REJECT: "admissions.reject",
  },

  STUDENTS: createPermissions("students"),
  STAFF: createPermissions("staff"),
  ACADEMICS: createPermissions("academics"),
  ATTENDANCE: createPermissions("attendance"),

  EXAMINATIONS: {
    ...createPermissions("examinations"),
    PUBLISH_RESULTS: "examinations.publish_results",
  },

  FEES: {
    ...createPermissions("fees"),
    COLLECT: "fees.collect",
    REFUND: "fees.refund",
  },

  DONATIONS: {
    ...createPermissions("donations"),
    RECORD: "donations.record",
    RECEIPT: "donations.receipt",
  },

  SPONSORSHIP: createPermissions("sponsorship"),
  ACCOUNTS: createPermissions("accounts"),
  HOSTEL: createPermissions("hostel"),
  MESS: createPermissions("mess"),
  LIBRARY: createPermissions("library"),
  INVENTORY: createPermissions("inventory"),
  EVENTS: createPermissions("events"),
  NOTICES: createPermissions("notices"),

  WEBSITE: {
    VIEW: "website.view",

    HOMEPAGE: createPermissions("website.homepage"),
    NAVIGATION: createPermissions("website.navigation"),
    ABOUT: createPermissions("website.about"),
    HISTORY: createPermissions("website.history"),
    COMMITTEE: createPermissions("website.committee"),
    PROGRAMS: createPermissions("website.programs"),
    TEACHERS: createPermissions("website.teachers"),
    FACILITIES: createPermissions("website.facilities"),
    EVENTS: createPermissions("website.events"),
    NOTICES: createPermissions("website.notices"),
    GALLERY: createPermissions("website.gallery"),
    DONATIONS: createPermissions("website.donations"),
    CONTACT: createPermissions("website.contact"),
    FAQ: createPermissions("website.faq"),
    FOOTER: createPermissions("website.footer"),
    SEO: createPermissions("website.seo"),
  },

  USERS: createPermissions("users"),

  ROLES: {
    ...createPermissions("roles"),
    ASSIGN: "roles.assign",
    MANAGE_PERMISSIONS: "roles.manage_permissions",
  },

  REPORTS: {
    VIEW: "reports.view",
    EXPORT: "reports.export",
    PRINT: "reports.print",
  },

  SETTINGS: {
    VIEW: "settings.view",
    UPDATE: "settings.update",
  },

  AUDIT: {
    VIEW: "audit.view",
  },

  SYSTEM: {
    MANAGE_SUPER_ADMIN: "system.manage_super_admin",
    MANAGE_SECURITY: "system.manage_security",
    MANAGE_BACKUP: "system.manage_backup",
  },
} as const;

// ==========================================
// ROLE LABELS
// ==========================================

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  muhtamim: "Muhtamim",
  teacher: "Teacher",
  accountant: "Accountant",
  hostel_warden: "Hostel Warden",
  librarian: "Librarian",
  student: "Student",
  parent: "Parent",
  donor: "Donor",
};

// ==========================================
// ROLE DASHBOARD ROUTES
// ==========================================

export const ROLE_DASHBOARD: Record<UserRole, string> = {
  super_admin: "/admin/dashboard",
  admin: "/admin/dashboard",
  muhtamim: "/admin/dashboard",
  teacher: "/teacher/dashboard",
  accountant: "/admin/dashboard",
  hostel_warden: "/admin/dashboard",
  librarian: "/admin/dashboard",
  student: "/student/dashboard",
  parent: "/parent/dashboard",
  donor: "/donor/dashboard",
};

// ==========================================
// PERMISSION HELPERS
// ==========================================

export const hasPermission = (
  userPermissions: readonly string[],
  requiredPermission: string
): boolean => {
  return userPermissions.includes(requiredPermission);
};

export const hasAnyPermission = (
  userPermissions: readonly string[],
  requiredPermissions: readonly string[]
): boolean => {
  return requiredPermissions.some((permission) =>
    hasPermission(userPermissions, permission)
  );
};

export const hasAllPermissions = (
  userPermissions: readonly string[],
  requiredPermissions: readonly string[]
): boolean => {
  return requiredPermissions.every((permission) =>
    hasPermission(userPermissions, permission)
  );
};

export const getDashboardRoute = (role: string): string => {
  if (Object.prototype.hasOwnProperty.call(ROLE_DASHBOARD, role)) {
    return ROLE_DASHBOARD[role as UserRole];
  }

  return "/login";
};

// ==========================================
// CENTRAL CONFIGURATION
// ==========================================

export const permissionsConfig = {
  roles: ROLES,
  permissions: PERMISSIONS,
  roleLabels: ROLE_LABELS,
  dashboardRoutes: ROLE_DASHBOARD,
} as const;

export default permissionsConfig;