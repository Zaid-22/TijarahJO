import { AUTH_GUEST_KEY, AUTH_LOGOUT_KEY, AUTH_SESSION_HINT_KEY } from "../shared/constants/authStorageKeys";
import { createSeed } from "./seed";
import type { DemoState, DemoUser } from "./types";

export const DEMO_STORAGE_KEY = "tijarahjo_demo_v1";
let memory: DemoState | undefined;
let memoryOnly = false;
export const hasPersistentStorage = () => !memoryOnly;
export function readState(): DemoState {
  if (memoryOnly) return structuredClone(memory ?? createSeed());
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const value = JSON.parse(raw) as DemoState;
      if (value.version === 1 && Array.isArray(value.posts) && Array.isArray(value.users) &&
        Array.isArray(value.messages) && Array.isArray(value.reports) && Array.isArray(value.audit) &&
        Array.isArray(value.reviews) && Array.isArray(value.comments) && Array.isArray(value.notifications) &&
        value.favorites && Number.isFinite(value.nextId)) {
        if (!value.catalogVersion) upgradeCatalog(value);
        return value;
      }
    }
  } catch { /* Damaged storage is replaced by a clean dataset. */ }
  return createSeed();
}
// IDs 1–30 belong to the original catalog. User-created records start at 100.
function upgradeCatalog(state: DemoState) {
  const oldPrices = [340, 245, 35, 95, 18, 285, 230, 175, 55, 125, 22, 210, 480, 325, 65, 110, 15, 310, 290, 215, 40, 140, 25, 195, 270, 145, 45, 155, 12, 165];
  const fresh = createSeed();
  const existing = new Map(state.posts.map(post => [post.id, post]));
  for (const next of fresh.posts) {
    const previous = existing.get(next.id);
    if (!previous) {
      if (Number(next.id) > 30) state.posts.push(next);
      continue;
    }
    // Only replace untouched sample listings. Keep uploads, edits and moderation.
    if (previous.images?.length !== 1 || !previous.image?.startsWith("/demo/") ||
        previous.images[0] !== previous.image ||
        !previous.description?.startsWith(previous.name + ". Well cared for and ready for a new home.") ||
        previous.categoryId !== next.categoryId || previous.price !== oldPrices[Number(next.id) - 1]) continue;
    const oldName = previous.name;
    Object.assign(previous, { image: next.image, images: next.images, name: next.name,
      description: next.description, price: next.price });
    for (const report of state.reports) {
      if (report.reportType === "LISTING" && report.targetID === Number(next.id) && report.targetLabel === oldName)
        report.targetLabel = next.name;
    }
  }
  state.catalogVersion = fresh.catalogVersion;
}

// Called before AuthProvider mounts, only by the isolated demo build.
export function initializeDemoSession() {
  const state = readState();
  try {
    if (localStorage.getItem(AUTH_LOGOUT_KEY) === "true" || localStorage.getItem(AUTH_GUEST_KEY) === "true") {
      state.session = null;
      localStorage.removeItem(AUTH_SESSION_HINT_KEY);
    } else {
      if (state.session === null && state.users.some(u => u.Id === 1 && u.RoleID === 2 && isActiveUser(u))) {
        state.session = 1;
      }
      if (currentUser(state)) localStorage.setItem(AUTH_SESSION_HINT_KEY, "true");
    }
    saveState(state);
  } catch { /* The app can continue as a guest when storage is blocked. */ }
}

export function saveState(state: DemoState): void {
  memory = structuredClone(state);
  try { localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state)); memoryOnly = false; }
  catch { memoryOnly = true; }
}
export function resetState(): void { saveState(createSeed()); }

export const isActiveUser = (user: DemoUser) => !user.IsDeleted && user.Status === 1 && !(Date.parse(user.SuspendedUntil ?? "") > Date.now());
export function currentUser(state: DemoState) { return state.users.find(u => u.Id === state.session && isActiveUser(u)); }
export class DemoError extends Error {
  constructor(public code: string, message: string) { super(message); }
}
export function requireUser(state: DemoState) {
  const user = currentUser(state);
  if (!user) throw new DemoError("HTTP_401", "Choose a demo account to try this action.");
  return user;
}
export function requireAdmin(state: DemoState) {
  const user = requireUser(state);
  if (user.RoleID !== 1) throw new DemoError("HTTP_403", "This action requires the Admin demo account.");
  return user;
}
export function requireOwner(state: DemoState, owner: string | number) {
  const user = requireUser(state);
  if (String(user.Id) !== String(owner) && user.RoleID !== 1)
    throw new DemoError("HTTP_403", "You can only change your own demo content.");
  return user;
}
