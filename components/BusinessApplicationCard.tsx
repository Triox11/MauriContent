import type { ApplicationView } from "@/lib/queries";
import { ApplicationBadge } from "@/components/Badge";
import { ActionButton } from "@/components/ActionButton";
import MessageThread from "@/components/MessageThread";
import { hoursUntilAutoRelease } from "@/lib/money";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import {
  acceptApplication,
  rejectApplication,
  approveDraft,
  requestRevision,
  confirmAndRelease,
} from "@/lib/actions";

export default function BusinessApplicationCard({
  view,
  businessId,
}: {
  view: ApplicationView;
  businessId: string;
}) {
  const locale = getLocale();
  const { application: app, profile, creator, deliverable } = view;
  const status = app.status;
  const showThread = status !== "applied" && status !== "rejected";

  return (
    <div className="glass p-5 space-y-4">
      {/* Creator header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold text-white">{creator?.name ?? "Creator"}</div>
          <div className="text-sm text-slate-400">
            {profile?.tiktokHandle || "—"}
          </div>
        </div>
        <ApplicationBadge status={status} />
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap gap-3 text-xs">
        <Chip>
          {(profile?.followers ?? 0).toLocaleString()} {t(locale, "app.followers")}
        </Chip>
        <Chip>
          {(profile?.avgViews ?? 0).toLocaleString()} {t(locale, "app.avgViews")}
        </Chip>
        {profile?.niche && <Chip>{profile.niche}</Chip>}
        <span className="badge bg-amber-500/10 text-amber-300 border border-amber-500/20">
          {t(locale, "app.unverified")}
        </span>
      </div>

      {profile?.portfolioLinks && profile.portfolioLinks.length > 0 && (
        <div className="text-xs text-slate-500">
          {t(locale, "app.portfolio")}{" "}
          {profile.portfolioLinks.map((link, i) => (
            <a key={i} href={link} target="_blank" rel="noreferrer"
              className="mr-2 text-teal-400 underline hover:text-teal-300 transition">
              {t(locale, "app.link")} {i + 1}
            </a>
          ))}
        </div>
      )}

      {/* Status-specific area */}
      {status === "applied" && (
        <div className="flex gap-2">
          <ActionButton action={acceptApplication} fields={{ applicationId: app.id }}>
            {t(locale, "app.accept")}
          </ActionButton>
          <ActionButton action={rejectApplication} fields={{ applicationId: app.id }} className="btn-secondary">
            {t(locale, "app.reject")}
          </ActionButton>
        </div>
      )}

      {status === "accepted" && (
        <InfoBox>{t(locale, "app.waitingDraft")}</InfoBox>
      )}

      {status === "revision_requested" && (
        <InfoBox variant="warn">
          {t(locale, "app.waitingRevision", { count: app.revisionCount })}
        </InfoBox>
      )}

      {status === "draft_submitted" && (
        <div className="glass-inner p-4 space-y-3 rounded-xl">
          {deliverable?.draftUrl && (
            <a href={deliverable.draftUrl} target="_blank" rel="noreferrer"
              className="text-sm font-medium text-teal-400 underline hover:text-teal-300 transition">
              {t(locale, "app.watchDraft")}
            </a>
          )}
          {app.flaggedForAdmin ? (
            <InfoBox variant="danger">{t(locale, "app.revCap")}</InfoBox>
          ) : (
            <div className="flex flex-wrap gap-2">
              <ActionButton action={approveDraft} fields={{ applicationId: app.id }}>
                {t(locale, "app.approve")}
              </ActionButton>
              <ActionButton action={requestRevision} fields={{ applicationId: app.id }} className="btn-secondary">
                {app.revisionCount < 2
                  ? t(locale, "app.requestRev", { count: app.revisionCount })
                  : t(locale, "app.sendAdmin")}
              </ActionButton>
            </div>
          )}
        </div>
      )}

      {status === "approved" && (
        <InfoBox variant="success">{t(locale, "app.approvedWait")}</InfoBox>
      )}

      {status === "posted" && (
        <div className="glass-inner p-4 space-y-3 rounded-xl">
          {deliverable?.postUrl && (
            <a href={deliverable.postUrl} target="_blank" rel="noreferrer"
              className="text-sm font-medium text-teal-400 underline hover:text-teal-300 transition">
              {t(locale, "app.seePost")}
            </a>
          )}
          <p className="text-xs text-slate-500">
            {app.postedAt && hoursUntilAutoRelease(app.postedAt) > 0
              ? t(locale, "app.autoRelease", { hours: Math.ceil(hoursUntilAutoRelease(app.postedAt)) })
              : t(locale, "app.autoSoon")}
          </p>
          <ActionButton
            action={confirmAndRelease}
            fields={{ applicationId: app.id }}
            confirm={t(locale, "app.confirmReleasePrompt")}
          >
            {t(locale, "app.confirmRelease")}
          </ActionButton>
        </div>
      )}

      {status === "paid" && (
        <InfoBox variant="success">
          {t(locale, "app.paid")}
          {deliverable?.postUrl && (
            <>
              {" "}
              <a href={deliverable.postUrl} target="_blank" rel="noreferrer"
                className="font-medium text-teal-400 underline">
                {t(locale, "app.viewPost")}
              </a>
            </>
          )}
        </InfoBox>
      )}

      {showThread && (
        <div className="border-t border-white/[0.06] pt-4">
          <MessageThread applicationId={app.id} currentUserId={businessId} />
        </div>
      )}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="badge bg-white/[0.06] text-slate-300 border border-white/[0.08]">
      {children}
    </span>
  );
}

function InfoBox({
  children,
  variant = "neutral",
}: {
  children: React.ReactNode;
  variant?: "neutral" | "success" | "warn" | "danger";
}) {
  const cls = {
    neutral: "glass-inner text-slate-300",
    success: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300",
    warn: "bg-amber-500/10 border border-amber-500/20 text-amber-300",
    danger: "bg-red-500/10 border border-red-500/20 text-red-300",
  }[variant];
  return <div className={`rounded-xl px-4 py-3 text-sm ${cls}`}>{children}</div>;
}
