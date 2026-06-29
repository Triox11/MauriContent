import type { ApplicationView } from "@/lib/queries";
import { ApplicationBadge } from "@/components/Badge";
import MessageThread from "@/components/MessageThread";
import { formatMoney, hoursUntilAutoRelease } from "@/lib/money";
import { submitDraft, submitPostLink } from "@/lib/actions";

// One of the creator's applications, with the right next step for its status.
export default function CreatorApplicationCard({
  view,
  creatorId,
}: {
  view: ApplicationView;
  creatorId: string;
}) {
  const { application: app, campaign, deliverable } = view;
  const status = app.status;
  const showThread = status !== "applied" && status !== "rejected";

  return (
    <div className="card space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold">{campaign?.title ?? "Campaign"}</div>
          <div className="text-sm text-slate-500">
            {campaign ? formatMoney(campaign.payPerCreator) : ""} ·{" "}
            {campaign?.niche}
          </div>
        </div>
        <ApplicationBadge status={status} />
      </div>

      {status === "applied" && (
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
          You applied. Waiting for the business to accept.
        </p>
      )}

      {status === "rejected" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Not selected this time. Keep applying!
        </p>
      )}

      {(status === "accepted" || status === "revision_requested") && (
        <form action={submitDraft} className="space-y-2 rounded-lg bg-slate-50 p-3">
          <input type="hidden" name="applicationId" value={app.id} />
          {status === "revision_requested" && (
            <p className="text-sm text-orange-700">
              Changes requested ({app.revisionCount}/2). Upload your new draft.
            </p>
          )}
          {status === "accepted" && (
            <p className="text-sm text-slate-600">
              You're in! Submit your draft video for review.
            </p>
          )}
          <label className="label" htmlFor={`draft-${app.id}`}>
            Draft video URL
          </label>
          <input
            id={`draft-${app.id}`}
            name="draftUrl"
            className="input"
            placeholder="https://..."
            required
          />
          <button className="btn-primary w-full" type="submit">
            Submit draft
          </button>
        </form>
      )}

      {status === "draft_submitted" && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Draft submitted. Waiting for the business to review.
          {deliverable?.draftUrl && (
            <>
              {" "}
              <a
                href={deliverable.draftUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand underline"
              >
                view
              </a>
            </>
          )}
        </p>
      )}

      {status === "approved" && (
        <form
          action={submitPostLink}
          className="space-y-2 rounded-lg bg-teal-50 p-3"
        >
          <input type="hidden" name="applicationId" value={app.id} />
          <p className="text-sm text-teal-800">
            Approved! Post it live on TikTok, then paste the link here to get
            paid.
          </p>
          <label className="label" htmlFor={`post-${app.id}`}>
            Live post link
          </label>
          <input
            id={`post-${app.id}`}
            name="postUrl"
            className="input"
            placeholder="https://tiktok.com/@you/video/..."
            required
          />
          <button className="btn-primary w-full" type="submit">
            Submit live link
          </button>
        </form>
      )}

      {status === "posted" && (
        <div className="rounded-lg bg-indigo-50 px-3 py-2 text-sm text-indigo-800">
          Posted! Payment releases when the business confirms — or
          automatically in about{" "}
          {app.postedAt && hoursUntilAutoRelease(app.postedAt) > 0
            ? `${Math.ceil(hoursUntilAutoRelease(app.postedAt))}h`
            : "a moment"}
          . You won't be left unpaid.
        </div>
      )}

      {status === "paid" && (
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          ✅ Payment released! The admin will send your{" "}
          {campaign ? formatMoney(campaign.payPerCreator) : "pay"} via Bankily.
        </div>
      )}

      {showThread && (
        <div className="border-t border-slate-100 pt-3">
          <MessageThread applicationId={app.id} currentUserId={creatorId} />
        </div>
      )}
    </div>
  );
}
