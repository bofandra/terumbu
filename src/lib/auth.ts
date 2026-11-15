import { and, eq, gt, inArray, notInArray } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db/client";
import { corporatePermissions, profiles, roles, sessions, userRoles, users } from "@/db/schema";
import { defaultAuthenticatedPathForAccount, forbiddenRedirectPath, internalRedirectPath, REGULAR_ACCOUNT_HOME } from "@/lib/account-destinations";
import { usesWhatsAppOperations } from "@/lib/operating-mode";
import { shouldUseSecureSessionCookie } from "@/lib/session-cookie";
import { newSessionToken, sessionTokenLookupCandidates, storedSessionToken } from "@/lib/session-token";
export { createPasswordHash, verifyPassword } from "@/lib/password";

const SESSION_COOKIE = "terumbu_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  displayName: string | null;
  heroLevel: number | null;
  xp: number | null;
};

export async function createSession(userId: string) {
  const token = newSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);

  await db.insert(sessions).values({
    userId,
    sessionToken: storedSessionToken(token),
    expiresAt
  });

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
    sameSite: "lax",
    secure: shouldUseSecureSessionCookie()
  });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const tokenCandidates = sessionTokenLookupCandidates(token);

  if (tokenCandidates.length === 0) {
    return null;
  }

  const [sessionUser] = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      displayName: profiles.displayName,
      heroLevel: profiles.heroLevel,
      xp: profiles.xp
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(and(inArray(sessions.sessionToken, tokenCandidates), gt(sessions.expiresAt, new Date())))
    .limit(1);

  return sessionUser ?? null;
}

export async function requireUser(nextPath = "/dashboard") {
  const user = await getSessionUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  return user;
}

export async function getUserRoles(userId: string) {
  const rows = await db
    .select({
      key: roles.key
    })
    .from(userRoles)
    .innerJoin(roles, eq(userRoles.roleId, roles.id))
    .where(eq(userRoles.userId, userId));

  return rows.map((row) => row.key);
}

export async function getDefaultAuthenticatedPath(userId: string) {
  const roleKeys = await getUserRoles(userId);

  if (roleKeys.some((role) => ["admin", "corporate_admin"].includes(role) || (!usesWhatsAppOperations() && role === "partner"))) {
    return defaultAuthenticatedPathForAccount({ roles: roleKeys });
  }

  const [corporateAccess] = await db
    .select({
      id: corporatePermissions.id
    })
    .from(corporatePermissions)
    .where(eq(corporatePermissions.userId, userId))
    .limit(1);

  return defaultAuthenticatedPathForAccount({
    roles: roleKeys,
    hasCorporateAccess: Boolean(corporateAccess)
  });
}

export async function requireRole(allowedRoles: string[], nextPath = "/dashboard") {
  const user = await requireUser(nextPath);
  const roleKeys = await getUserRoles(user.id);

  if (!roleKeys.some((role) => allowedRoles.includes(role))) {
    redirect(forbiddenRedirectPath(nextPath));
  }

  return user;
}

export async function requirePartnerRole(nextPath = "/partner") {
  const user = await requireUser(nextPath);
  const roleKeys = await getUserRoles(user.id);

  if (usesWhatsAppOperations() || !roleKeys.includes("partner") || roleKeys.includes("admin")) {
    redirect(forbiddenRedirectPath(nextPath));
  }

  return user;
}

export async function requireConservationOperator(nextPath = "/partner") {
  return usesWhatsAppOperations()
    ? requireRole(["admin"], "/admin/conservation")
    : requirePartnerRole(nextPath);
}

export async function requireCorporateAdminRole(nextPath = "/corporate") {
  const user = await requireUser(nextPath);
  const roleKeys = await getUserRoles(user.id);

  if (!roleKeys.includes("corporate_admin") || roleKeys.includes("admin")) {
    redirect(forbiddenRedirectPath(nextPath));
  }

  return user;
}

// Scoped corporate actions independently check account membership and capabilities.
// Never let a platform admin inherit a customer's corporate operator rights.
export async function requireCorporateOperatorRole(nextPath = "/corporate") {
  const user = await requireUser(nextPath);
  const roles = await getUserRoles(user.id);
  if (roles.includes("admin")) redirect(forbiddenRedirectPath(nextPath));
  return user;
}

/**
 * After a verified password change, invalidate every other browser/device.
 * Preserve the currently authenticated cookie (including legacy raw-token
 * sessions) so the person changing their password stays signed in.
 * Scoped by userId: never touch sessions that belong to another user.
 */
export async function revokeOtherUserSessions(userId: string) {
  const cookieStore = await cookies();
  const currentToken = cookieStore.get(SESSION_COOKIE)?.value;
  const keepCandidates = sessionTokenLookupCandidates(currentToken ?? "");

  await db.delete(sessions).where(
    keepCandidates.length > 0
      ? and(eq(sessions.userId, userId), notInArray(sessions.sessionToken, keepCandidates))
      : eq(sessions.userId, userId)
  );
}

export async function destroyCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    const tokenCandidates = sessionTokenLookupCandidates(token);

    if (tokenCandidates.length > 0) {
      await db.delete(sessions).where(inArray(sessions.sessionToken, tokenCandidates));
    }
  }

  cookieStore.delete(SESSION_COOKIE);
}

export function safeRedirectPath(value: FormDataEntryValue | string | null | undefined, fallback = REGULAR_ACCOUNT_HOME) {
  return internalRedirectPath(typeof value === "string" ? value : null, fallback);
}
