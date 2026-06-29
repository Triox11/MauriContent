"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { mutate, newId } from "./db";
import { hashPassword, verifyPassword } from "./password";
import { setSession, clearSession, getCurrentUser } from "./auth";
import { costCampaign, DEFAULT_PLATFORM_FEE_PERCENT } from "./money";
import { releaseEscrowForApplication } from "./service";
import { locales } from "./i18n";
import type { Locale } from "./i18n";
import type { Role } from "./types";

// Refresh the main sections after any mutation. Small app, so we keep it broad.
function revalidateAll() {
  revalidatePath("/", "layout");
}

function str(formData: FormData, key: string): string {
  return (formData.get(key) ?? "").toString().trim();
}
function num(formData: FormData, key: string): number {
  return Number(formData.get(key) ?? 0);
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function signUp(formData: FormData) {
  const role = str(formData, "role") as Role;
  const name = str(formData, "name");
  const email = str(formData, "email").toLowerCase();
  const phone = str(formData, "phone");
  const password = str(formData, "password");

  if (!["business", "creator"].includes(role))
    return redirect("/signup?error=role");
  if (!name || !email || !password)
    return redirect("/signup?error=missing");

  const exists = await mutate((db) =>
    db.users.some((u) => u.email === email)
  );
  if (exists) return redirect("/signup?error=exists");

  const id = await mutate((db) => {
    const userId = newId("user");
    db.users.push({
      id: userId,
      role,
      name,
      email,
      phone,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    });
    if (role === "creator") {
      db.creatorProfiles.push({
        userId,
        tiktokHandle: "",
        followers: 0,
        avgViews: 0,
        niche: "",
        portfolioLinks: [],
        verified: false,
      });
    }
    return userId;
  });

  setSession(id);
  revalidateAll();
  redirect(role === "business" ? "/business" : "/creator");
}

export async function logIn(formData: FormData) {
  const email = str(formData, "email").toLowerCase();
  const password = str(formData, "password");

  const user = await mutate((db) =>
    db.users.find((u) => u.email === email)
  );
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return redirect("/login?error=invalid");
  }
  setSession(user.id);
  revalidateAll();
  if (user.role === "admin") redirect("/admin");
  redirect(user.role === "business" ? "/business" : "/creator");
}

export async function logOut() {
  clearSession();
  revalidateAll();
  redirect("/");
}

// ---------------------------------------------------------------------------
// Creator profile
// ---------------------------------------------------------------------------

export async function saveCreatorProfile(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") return redirect("/login");

  const portfolioLinks = str(formData, "portfolioLinks")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  await mutate((db) => {
    let profile = db.creatorProfiles.find((p) => p.userId === user.id);
    if (!profile) {
      profile = {
        userId: user.id,
        tiktokHandle: "",
        followers: 0,
        avgViews: 0,
        niche: "",
        portfolioLinks: [],
        verified: false,
      };
      db.creatorProfiles.push(profile);
    }
    profile.tiktokHandle = str(formData, "tiktokHandle");
    profile.followers = num(formData, "followers");
    profile.avgViews = num(formData, "avgViews");
    profile.niche = str(formData, "niche");
    profile.portfolioLinks = portfolioLinks;
    // HOOK: TikTok metric verification API would set `verified` here.
  });
  revalidateAll();
  redirect("/creator/profile?saved=1");
}

// ---------------------------------------------------------------------------
// Business: campaigns
// ---------------------------------------------------------------------------

export async function createCampaign(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");

  const payPerCreator = num(formData, "payPerCreator");
  const numCreators = num(formData, "numCreators");
  const videosPerCreator = num(formData, "videosPerCreator");
  const feePercent = DEFAULT_PLATFORM_FEE_PERCENT;
  const { total } = costCampaign(payPerCreator, numCreators, feePercent);

  const id = await mutate((db) => {
    const campaignId = newId("camp");
    db.campaigns.push({
      id: campaignId,
      businessId: user.id,
      title: str(formData, "title"),
      brief: str(formData, "brief"),
      niche: str(formData, "niche"),
      payPerCreator,
      numCreators,
      videosPerCreator,
      platformFeePercent: feePercent,
      total,
      status: "draft", // not live until funded
      createdAt: new Date().toISOString(),
    });
    return campaignId;
  });
  revalidateAll();
  redirect(`/business/campaigns/${id}`);
}

// Confirm the upfront Bankily payment and put funds in escrow.
// MVP: payment collection is a manual confirm (stubbed). The total is held.
// HOOK: replace with a real Bankily merchant collection callback.
export async function fundCampaign(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const campaignId = str(formData, "campaignId");

  await mutate((db) => {
    const c = db.campaigns.find(
      (x) => x.id === campaignId && x.businessId === user.id
    );
    if (!c || c.status !== "draft") return;
    c.status = "funded";
    const { creatorPayTotal, platformFee, total } = costCampaign(
      c.payPerCreator,
      c.numCreators,
      c.platformFeePercent
    );
    db.escrows.push({
      id: newId("escrow"),
      campaignId: c.id,
      amountHeld: total,
      amountReleased: 0,
      feeKept: platformFee,
      status: "held",
    });
    void creatorPayTotal;
  });
  revalidateAll();
  redirect(`/business/campaigns/${campaignId}`);
}

export async function cancelCampaign(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const campaignId = str(formData, "campaignId");

  await mutate((db) => {
    const c = db.campaigns.find(
      (x) => x.id === campaignId && x.businessId === user.id
    );
    if (!c) return;
    const hasAccepted = db.applications.some(
      (a) =>
        a.campaignId === c.id &&
        a.status !== "applied" &&
        a.status !== "rejected"
    );
    // Only refund/cancel cleanly if no creator has been accepted yet.
    if (hasAccepted) return;
    c.status = "cancelled";
    const escrow = db.escrows.find((e) => e.campaignId === c.id);
    if (escrow) {
      // Refund the business in full (minus nothing for now).
      escrow.amountReleased = 0;
      escrow.amountHeld = 0;
      escrow.status = "refunded";
    }
  });
  revalidateAll();
  redirect(`/business/campaigns/${campaignId}`);
}

// ---------------------------------------------------------------------------
// Business: applications review
// ---------------------------------------------------------------------------

async function ownsCampaignOfApplication(
  userId: string,
  applicationId: string
): Promise<boolean> {
  return mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app) return false;
    const c = db.campaigns.find((x) => x.id === app.campaignId);
    return !!c && c.businessId === userId;
  });
}

export async function acceptApplication(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  if (!(await ownsCampaignOfApplication(user.id, applicationId)))
    return redirect("/business");

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== "applied") return;
    app.status = "accepted";
    const c = db.campaigns.find((x) => x.id === app.campaignId);
    if (c && c.status === "funded") c.status = "in_progress";
  });
  revalidateAll();
}

export async function rejectApplication(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  if (!(await ownsCampaignOfApplication(user.id, applicationId)))
    return redirect("/business");

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== "applied") return;
    app.status = "rejected";
  });
  revalidateAll();
}

export async function requestRevision(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  if (!(await ownsCampaignOfApplication(user.id, applicationId)))
    return redirect("/business");

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== "draft_submitted") return;
    if (app.revisionCount >= 2) {
      // Revisions are capped at 2 — flag for admin instead of asking again.
      app.flaggedForAdmin = true;
      return;
    }
    app.revisionCount += 1;
    app.status = "revision_requested";
    const d = db.deliverables.find((x) => x.applicationId === app.id);
    if (d) d.status = "revision_requested";
    if (app.revisionCount >= 2) app.flaggedForAdmin = true;
  });
  revalidateAll();
}

export async function approveDraft(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  if (!(await ownsCampaignOfApplication(user.id, applicationId)))
    return redirect("/business");

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== "draft_submitted") return;
    app.status = "approved";
    app.flaggedForAdmin = false;
    const d = db.deliverables.find((x) => x.applicationId === app.id);
    if (d) d.status = "approved";
  });
  revalidateAll();
}

// Business confirms the post is live and releases payment from escrow.
export async function confirmAndRelease(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "business") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  if (!(await ownsCampaignOfApplication(user.id, applicationId)))
    return redirect("/business");

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app) return;
    releaseEscrowForApplication(db, app, "confirmed");
  });
  revalidateAll();
}

// ---------------------------------------------------------------------------
// Creator: apply + deliverables
// ---------------------------------------------------------------------------

export async function applyToCampaign(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") return redirect("/login");
  const campaignId = str(formData, "campaignId");

  await mutate((db) => {
    const c = db.campaigns.find((x) => x.id === campaignId);
    if (!c || (c.status !== "funded" && c.status !== "in_progress")) return;
    const already = db.applications.some(
      (a) => a.campaignId === campaignId && a.creatorId === user.id
    );
    if (already) return;
    db.applications.push({
      id: newId("app"),
      campaignId,
      creatorId: user.id,
      status: "applied",
      revisionCount: 0,
      flaggedForAdmin: false,
      postedAt: null,
      createdAt: new Date().toISOString(),
    });
  });
  revalidateAll();
  redirect("/creator/applications");
}

export async function submitDraft(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  const draftUrl = str(formData, "draftUrl");
  if (!draftUrl) return;

  await mutate((db) => {
    const app = db.applications.find(
      (a) => a.id === applicationId && a.creatorId === user.id
    );
    if (!app) return;
    if (app.status !== "accepted" && app.status !== "revision_requested")
      return;
    app.status = "draft_submitted";
    let d = db.deliverables.find((x) => x.applicationId === app.id);
    if (!d) {
      d = {
        id: newId("deliv"),
        applicationId: app.id,
        draftUrl: null,
        postUrl: null,
        status: "draft_submitted",
        updatedAt: new Date().toISOString(),
      };
      db.deliverables.push(d);
    }
    d.draftUrl = draftUrl;
    d.status = "draft_submitted";
    d.updatedAt = new Date().toISOString();
  });
  revalidateAll();
}

export async function submitPostLink(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "creator") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  const postUrl = str(formData, "postUrl");
  if (!postUrl) return;

  await mutate((db) => {
    const app = db.applications.find(
      (a) => a.id === applicationId && a.creatorId === user.id
    );
    if (!app || app.status !== "approved") return;
    app.status = "posted";
    app.postedAt = new Date().toISOString(); // starts the 72h auto-release timer
    const d = db.deliverables.find((x) => x.applicationId === app.id);
    if (d) {
      d.postUrl = postUrl;
      d.status = "posted";
      d.updatedAt = new Date().toISOString();
    }
  });
  revalidateAll();
}

// ---------------------------------------------------------------------------
// Shared: messaging
// ---------------------------------------------------------------------------

export async function sendMessage(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) return redirect("/login");
  const applicationId = str(formData, "applicationId");
  const body = str(formData, "body");
  if (!body) return;

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app) return;
    const c = db.campaigns.find((x) => x.id === app.campaignId);
    const allowed =
      app.creatorId === user.id ||
      (c && c.businessId === user.id) ||
      user.role === "admin";
    if (!allowed) return;
    db.messages.push({
      id: newId("msg"),
      applicationId,
      senderId: user.id,
      body,
      createdAt: new Date().toISOString(),
    });
  });
  revalidateAll();
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

export async function markPayoutPaid(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return redirect("/login");
  const payoutId = str(formData, "payoutId");

  await mutate((db) => {
    const p = db.payouts.find((x) => x.id === payoutId);
    if (!p || p.status === "paid") return;
    p.status = "paid";
    p.paidAt = new Date().toISOString();
  });
  revalidateAll();
}

// ---------------------------------------------------------------------------
// Locale
// ---------------------------------------------------------------------------

export async function setLocale(formData: FormData) {
  const locale = str(formData, "locale") as Locale;
  if (locales.includes(locale)) {
    cookies().set("mc_locale", locale, {
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  revalidateAll();
}

// Admin resolves a flagged application (revision cap hit).
export async function adminResolveFlag(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return redirect("/login");
  const applicationId = str(formData, "applicationId");
  const decision = str(formData, "decision"); // "approve" | "reject"

  await mutate((db) => {
    const app = db.applications.find((a) => a.id === applicationId);
    if (!app) return;
    app.flaggedForAdmin = false;
    if (decision === "approve") {
      app.status = "approved";
      const d = db.deliverables.find((x) => x.applicationId === app.id);
      if (d) d.status = "approved";
    } else if (decision === "reject") {
      app.status = "rejected";
    }
  });
  revalidateAll();
}
