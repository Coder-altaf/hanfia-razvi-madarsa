// ==========================================
// AUTH TYPES
// ==========================================

export type DemoRole =
  | "admin"
  | "student"
  | "teacher"
  | "parent"
  | "donor";

export interface DemoUser {
  id: string;
  name: string;
  username: string;
  email: string;
  mobile: string;
  role: DemoRole;
  passwordHash: string;
  salt: string;
}

export type DemoSession = Pick<
  DemoUser,
  "id" | "name" | "username" | "role"
>;

export interface RegisterPayload {
  name: string;
  username: string;
  email: string;
  mobile: string;
  password: string;
}

interface ResetRequest {
  token: string;
  userId: string;
  expiresAt: number;
}

// ==========================================
// STORAGE KEYS
// ==========================================

const USERS_KEY = "hanfia_demo_users";

const SESSION_KEY = "hanfia_demo_session";

const RESET_KEY = "hanfia_demo_reset";

// ==========================================
// DASHBOARD ROUTES
// ==========================================

export const dashboardRoutes: Record<
  DemoRole,
  string
> = {
  admin: "/admin/dashboard",
  student: "/student/dashboard",
  teacher: "/teacher/dashboard",
  parent: "/parent/dashboard",
  donor: "/donor/dashboard",
};

// ==========================================
// STORAGE HELPER
// ==========================================

function readStorage<T>(
  storage: Storage,
  key: string,
  fallback: T
): T {

  try {

    const value = storage.getItem(key);

    return value
      ? JSON.parse(value) as T
      : fallback;

  } catch {

    return fallback;

  }

}

// ==========================================
// GET USERS
// ==========================================

export function getDemoUsers(): DemoUser[] {

  if (typeof window === "undefined") {
    return [];
  }

  const users = readStorage<DemoUser[]>(
    localStorage,
    USERS_KEY,
    []
  );

  return Array.isArray(users) ? users : [];

}

// ==========================================
// SAVE USERS
// ==========================================

function saveUsers(users: DemoUser[]) {

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

}

// ==========================================
// PASSWORD HASH
// ==========================================

async function hashPassword(
  password: string,
  salt: string
): Promise<string> {

  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: 200000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) =>
      byte.toString(16).padStart(2, "0")
    )
    .join("");

}

// ==========================================
// REGISTER USER
// ==========================================

export async function registerDemoUser(
  payload: RegisterPayload
) {

  const name = payload.name.trim();

  const username =
    payload.username.trim().toLowerCase();

  const email =
    payload.email.trim().toLowerCase();

  const mobile =
    payload.mobile.trim();

  if (!name || !username) {

    throw new Error(
      "Name and username are required."
    );

  }

  if (!/^[a-z0-9_.-]{3,30}$/.test(username)) {

    throw new Error(
      "Enter a valid username of 3 to 30 characters."
    );

  }

  if (username.startsWith("demo-")) {

    throw new Error(
      "This username is reserved."
    );

  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

    throw new Error(
      "Please enter a valid email address."
    );

  }

  if (
    mobile &&
    !/^[0-9]{10}$/.test(mobile)
  ) {

    throw new Error(
      "Please enter a valid mobile number."
    );

  }

  if (payload.password.length < 8) {

    throw new Error(
      "Password must contain at least 8 characters."
    );

  }

  const salt = crypto.randomUUID();

  const passwordHash = await hashPassword(
    payload.password,
    salt
  );

  const users = getDemoUsers();

  const existingUser = users.some(
    (user) =>
      user.username === username ||
      user.email === email ||
      Boolean(mobile && user.mobile === mobile)
  );

  if (existingUser) {

    throw new Error(
      "An account with these details already exists."
    );

  }

  const newUser: DemoUser = {

    id: crypto.randomUUID(),

    name,

    username,

    email,

    mobile,

    // Public demo registration role

    role: "donor",

    passwordHash,

    salt,

  };

  saveUsers([
    ...users,
    newUser,
  ]);

}

// ==========================================
// SAVE SESSION
// ==========================================

function saveSession(
  session: DemoSession,
  remember: boolean
) {

  localStorage.removeItem(SESSION_KEY);

  sessionStorage.removeItem(SESSION_KEY);

  const storage = remember
    ? localStorage
    : sessionStorage;

  storage.setItem(
    SESSION_KEY,
    JSON.stringify(session)
  );

  return session;

}

// ==========================================
// LOGIN USER
// ==========================================

export async function loginDemoUser(
  identifier: string,
  password: string,
  remember = false
) {

  const loginId =
    identifier.trim().toLowerCase();

  // Public demo accounts

  const demoRoles: DemoRole[] = [
    "admin",
    "student",
    "teacher",
    "parent",
    "donor",
  ];

  const demoRole = demoRoles.find(
    (role) => loginId === `demo-${role}`
  );

  if (demoRole) {

    if (password !== "Demo@12345") {

      throw new Error(
        "Invalid username or password."
      );

    }

    return saveSession(
      {
        id: `demo-${demoRole}`,

        name: `Demo ${demoRole}`,

        username: loginId,

        role: demoRole,
      },
      remember
    );

  }

  // Registered local user

  const user = getDemoUsers().find(
    (item) =>
      item.username === loginId ||
      item.email === loginId ||
      Boolean(item.mobile && item.mobile === loginId)
  );

  if (!user) {

    throw new Error(
      "Invalid username or password."
    );

  }

  const enteredHash = await hashPassword(
    password,
    user.salt
  );

  if (enteredHash !== user.passwordHash) {

    throw new Error(
      "Invalid username or password."
    );

  }

  return saveSession(
    {
      id: user.id,

      name: user.name,

      username: user.username,

      role: user.role,
    },
    remember
  );

}

// ==========================================
// GET CURRENT SESSION
// ==========================================

export function getDemoSession(): DemoSession | null {

  if (typeof window === "undefined") {

    return null;

  }

  return (

    readStorage<DemoSession | null>(
      sessionStorage,
      SESSION_KEY,
      null
    ) ||

    readStorage<DemoSession | null>(
      localStorage,
      SESSION_KEY,
      null
    )

  );

}

// ==========================================
// LOGOUT
// ==========================================

export function logoutDemoUser() {

  if (typeof window === "undefined") return;

  localStorage.removeItem(SESSION_KEY);

  sessionStorage.removeItem(SESSION_KEY);

  sessionStorage.removeItem(RESET_KEY);

}

// ==========================================
// FORGOT PASSWORD
// ==========================================

export function requestDemoPasswordReset(
  identifier: string
) {

  sessionStorage.removeItem(RESET_KEY);

  const value =
    identifier.trim().toLowerCase();

  const user = getDemoUsers().find(
    (item) =>
      item.email === value ||
      item.username === value
  );

  if (!user) {

    throw new Error(
      "No registered local demo account found."
    );

  }

  const request: ResetRequest = {

    token: crypto.randomUUID(),

    userId: user.id,

    // 10 minute demo reset expiry

    expiresAt: Date.now() + 10 * 60 * 1000,

  };

  sessionStorage.setItem(
    RESET_KEY,
    JSON.stringify(request)
  );

  return request.token;

}

// ==========================================
// VALIDATE RESET TOKEN
// ==========================================

export function getValidResetRequest(
  token: string
): ResetRequest | null {

  if (typeof window === "undefined") {

    return null;

  }

  const request = readStorage<ResetRequest | null>(
    sessionStorage,
    RESET_KEY,
    null
  );

  if (
    !token ||
    !request ||
    request.token !== token ||
    request.expiresAt <= Date.now()
  ) {

    return null;

  }

  return request;

}

// ==========================================
// RESET PASSWORD
// ==========================================

export async function resetDemoPassword(
  token: string,
  password: string
) {

  const request = getValidResetRequest(token);

  if (!request) {

    throw new Error(
      "Invalid or expired reset request."
    );

  }

  if (password.length < 8) {

    throw new Error(
      "Password must contain at least 8 characters."
    );

  }

  const user = getDemoUsers().find(
    (item) => item.id === request.userId
  );

  if (!user) {

    throw new Error(
      "Demo account not found."
    );

  }

  const salt = crypto.randomUUID();

  const passwordHash = await hashPassword(
    password,
    salt
  );

  if (!getValidResetRequest(token)) {

    throw new Error(
      "Reset request has expired."
    );

  }

  const users = getDemoUsers();

  const updatedUsers = users.map(
    (item) =>

      item.id === request.userId

        ? {
            ...item,
            salt,
            passwordHash,
          }

        : item

  );

  saveUsers(updatedUsers);

  sessionStorage.removeItem(RESET_KEY);

  logoutDemoUser();

}