export const STAFF_ROLE_LABELS = {
  customer_support: "Ubufasha bw'abakiriya",
  marketing: 'Kwamamaza',
  developer: 'Utegura porogaramu',
  admin: 'Ubufasha ku bakiriya (Admin hore)',
  super_admin: 'Umuyobozi Mukuru',
  customer: 'Umukiriya',
};

export const STAFF_ROLE_HOME = {
  customer_support: '/admin',
  marketing: '/admin/events-news',
  developer: '/admin/services',
  admin: '/admin',
  super_admin: '/admin',
};

export const isStaffRole = (role) => Object.hasOwn(STAFF_ROLE_HOME, role);

export const getStaffRoleHome = (role) => STAFF_ROLE_HOME[role] || '/portal';

export const hasFullAdminAccess = (role) => role === 'super_admin';

export const getStaffPermissionRole = (role) => role === 'admin' ? 'customer_support' : role;
