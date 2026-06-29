import type { ApplicationView } from "@/lib/queries";
import { ApplicationBadge } from "@/components/Badge";
import MessageThread from "@/components/MessageThread";
import { formatMoney, hoursUntilAutoRelease } from "@/lib/money";
import { submitDraft, submitPostLink } from "@/lib/actions";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export default function CreatorApplicationCard({
  view,
  creatorId,
}: {
  view: ApplicationView;
  creatorId: string;
}) {
  const locale = getLocale();
  const { application: app, campaign, deliverable } = view;
  const status = app.status;
  const showThread = status !== "applied" && status !== "rejected";

  return (
    <div className="glass p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold text-white">{campaign?.title ?? "—"}</div>
          <div className="text-sm text-slate-400">
            {campaign ? formatMoney(campaign.payPerCreator) : ""}{" "}
            {campaign?.niche ? `· ${campaign.niche}` : ""}
          </div>
        </div>
        <ApplicationBadge status={status} />
      </div>

      {status === "applied" && (
        <InfoBox>{t(locale, "ca.applied")}</InfoBox>
      )}

      {status === "rejected" && (
        <InfoBox variant="danger">{t(locale, "ca.rejected")}</InfoBox>
      )}

      {(status === "accepted" || status === "revision_requested") && (
        <form action={submitDraft} className="glass-inner p-4 space-y-3 rounded-xl">
          <input type="hidden" name="applicationId" value={app.id} />
          <InfoBox variant={status === "revision_requested" ? "warn" : "neutral"}>
            {status === "revision_requested"
              ? t(locale, "ca.revisionMsg", { count: app.revisionCount })
              : t(locale, "ca.acceptedMsg")}
          </InfoBox>
          <label className="label" htmlFor={`draft-${app.id}`}>
            {t(locale, "ca.draftUrl")}
          </label>
          <input
            id={`draft-${app.id}`}
            name="draftUrl"
            className="input"
            placeholder="https://..."
            required
          />
          <button className="btn-primary w-full" type="submit">
            {t(locale, "ca.submitDraft")}
          </button>
        </form>
      )}

      {status === "draft_submitted" && (
        <InfoBox variant="warn">
          {t(locale, "ca.draftPending")}
          {deliverable?.draftUrl && (
            <>
              {" "}
              <a href={deliverable.draftUrl} target="_blank" rel="noreferrer"
                className="font-medium text-teal-400 underline">
                {t(locale, "c.view")}
              </a>
            </>
          )}
        </InfoBox>
      )}

      {status === "approved" && (
        <form action={submitPostLink} className="glass-inner p-4 space-y-3 rounded-xl">
          <input type="hidden" name="applicationId" value={app.id} />
          <InfoBox variant="success">{t(locale, "ca.approvedMsg")}</InfoBox>
          <label className="label" htmlFor={`post-${app.id}`}>
            {t(locale, "ca.postUrl")}
          </label>
          <input
            id={`post-${app.id}`}
            name="postUrl"
            className="input"
            placeholder="https://tiktok.com/@you/video/..."
            required
          />
          <button className="btn-primary w-full" type="submit">
            {t(locale, "ca.submitPost")}
          </button>
        </form>
      )}

      {status === "posted" && (
        <InfoBox variant="neutral">
          {app.postedAt && hoursUntilAutoRelease(app.postedAt) > 0
            ? t(locale, "ca.postedMsg", { hours: Math.ceil(hoursUntilAutoRelease(app.postedAt)) })
            : t(locale, "ca.postedSoon")}
        </InfoBox>
      )}

      {status === "paid" && (
        <InfoBox variant="success">
          {t(locale, "ca.paidMsg", {
            amount: campaign ? formatMoney(campaign.payPerCreator) : "—",
          })}
        </InfoBox>
      )}

      {showThread && (
        <div className="border-t border-white/[0.06] pt-4">
          <MessageThread applicationId={app.id} currentUserId={creatorId} />
        </div>
      )}
    </div>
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
