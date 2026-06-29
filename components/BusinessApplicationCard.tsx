import type { ApplicationView } from "@/lib/queries";
import { ApplicationBadge } from "@/components/Badge";
import { ActionButton } from "@/components/ActionButton";
import MessageThread from "@/components/MessageThread";
import { hoursUntilAutoRelease } from "@/lib/money";
import {
  acceptApplication,
  rejectApplication,
  approveDraft,
  requestRevision,
  confirmAndRelease,
} from "@/lib/actions";

// One applicant, from the business's point of view, with the right actions
// for the current status.
export default function BusinessApplicationCard({
  view,
  businessId,
}: {
  view: ApplicationView;
  businessId: string;
}) {
  const { application: app, profile, creator, deliverable } = view;
  const status = app.status;
  const showThread = status !== "applied" && status !== "rejected";

  return (
    <div className="card space-y-4">
      {/* Creator header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold">{creator?.name ?? "Creator"}</div>
          <div className="text-sm text-slate-500">
            {profile?.tiktokHandle || "no TikTok handle yet"}
          </div>
        </div>
        <ApplicationBadge status={status} />
      </div>

      {/* Metrics (self-reported, unverified) */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
        <span>{(profile?.followers ?? 0).toLocaleString()} followers</span>
        <span>{(profile?.avgViews ?? 0).toLocaleString()} avg views</span>
        {profile?.niche && <span>{profile.niche}</span>}
        <span className="badge bg-amber-100 text-amber-800">
          metrics unverified
        </span>
      </div>
      {profile?.portfolioLinks && profile.portfolioLinks.length > 0 && (
        <div className="text-xs">
          <span className="text-slate-500">Portfolio: </span>
          {profile.portfolioLinks.map((link, i) => (
            <a
              key={i}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mr-2 text-brand underline"
            >
              link {i + 1}
            </a>
          ))}
        </div>
      )}

      {/* Status-specific review area */}
      {status === "applied" && (
        <div className="flex gap-2">
          <ActionButton
            action={acceptApplication}
            fields={{ applicationId: app.id }}
          >
            Accept
          </ActionButton>
          <ActionButton
            action={rejectApplication}
            fields={{ applicationId: app.id }}
            className="btn-secondary"
          >
            Reject
          </ActionButton>
        </div>
      )}

      {status === "accepted" && (
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
          Waiting for the creator to submit a draft video.
        </p>
      )}

      {status === "revision_requested" && (
        <p className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-orange-700">
          You asked for changes ({app.revisionCount}/2 used). Waiting for the
          new draft.
        </p>
      )}

      {status === "draft_submitted" && (
        <div className="space-y-3 rounded-lg bg-slate-50 p-3">
          <a
            href={deliverable?.draftUrl ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-brand underline"
          >
            ▶ Watch the draft
          </a>
          {app.flaggedForAdmin ? (
            <p className="text-sm text-red-700">
              Revision limit reached (2/2). This was sent to admin for review —
              you can't request more changes.
            </p>
          ) : (
            <div className="flex gap-2">
              <ActionButton
                action={approveDraft}
                fields={{ applicationId: app.id }}
              >
                Approve
              </ActionButton>
              {app.revisionCount < 2 ? (
                <ActionButton
                  action={requestRevision}
                  fields={{ applicationId: app.id }}
                  className="btn-secondary"
                >
                  Request changes ({app.revisionCount}/2)
                </ActionButton>
              ) : (
                <ActionButton
                  action={requestRevision}
                  fields={{ applicationId: app.id }}
                  className="btn-secondary"
                >
                  Send to admin
                </ActionButton>
              )}
            </div>
          )}
        </div>
      )}

      {status === "approved" && (
        <p className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-800">
          Approved! Waiting for the creator to post it live and share the link.
        </p>
      )}

      {status === "posted" && (
        <div className="space-y-3 rounded-lg bg-indigo-50 p-3">
          <a
            href={deliverable?.postUrl ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-brand underline"
          >
            🔗 See the live post
          </a>
          <p className="text-xs text-slate-600">
            {app.postedAt && hoursUntilAutoRelease(app.postedAt) > 0
              ? `If you do nothing, payment auto-releases in about ${Math.ceil(
                  hoursUntilAutoRelease(app.postedAt)
                )}h.`
              : "Payment will auto-release shortly."}
          </p>
          <ActionButton
            action={confirmAndRelease}
            fields={{ applicationId: app.id }}
            confirm="Confirm the post is live and release payment from escrow?"
          >
            Confirm & release payment
          </ActionButton>
        </div>
      )}

      {status === "paid" && (
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          ✅ Paid. Payment was released to the payout queue.
          {deliverable?.postUrl && (
            <>
              {" "}
              <a
                href={deliverable.postUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand underline"
              >
                View post
              </a>
            </>
          )}
        </div>
      )}

      {showThread && (
        <div className="border-t border-slate-100 pt-3">
          <MessageThread applicationId={app.id} currentUserId={businessId} />
        </div>
      )}
    </div>
  );
}
