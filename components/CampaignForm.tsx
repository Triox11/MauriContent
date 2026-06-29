"use client";

import { useState } from "react";
import { createCampaign } from "@/lib/actions";
import { costCampaign, formatMoney, DEFAULT_PLATFORM_FEE_PERCENT } from "@/lib/money";

// Create-campaign form with a live total preview (creator pay + platform fee).
export default function CampaignForm() {
  const [payPerCreator, setPay] = useState(2000);
  const [numCreators, setNum] = useState(3);
  const [videosPerCreator, setVideos] = useState(1);

  const { creatorPayTotal, platformFee, total } = costCampaign(
    payPerCreator || 0,
    numCreators || 0,
    DEFAULT_PLATFORM_FEE_PERCENT
  );

  return (
    <form action={createCampaign} className="space-y-5">
      <div className="card space-y-4">
        <div>
          <label className="label" htmlFor="title">
            Campaign title
          </label>
          <input
            id="title"
            name="title"
            className="input"
            placeholder="e.g. Promote our new restaurant"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="niche">
            Niche / topic
          </label>
          <input
            id="niche"
            name="niche"
            className="input"
            placeholder="e.g. Food, Fashion, Tech"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="brief">
            Brief — what should creators do?
          </label>
          <textarea
            id="brief"
            name="brief"
            className="input min-h-[120px]"
            placeholder="Explain the product, the message, any must-says or hashtags…"
            required
          />
        </div>
      </div>

      <div className="card space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="numCreators">
              Number of creators
            </label>
            <input
              id="numCreators"
              name="numCreators"
              type="number"
              min={1}
              className="input"
              value={numCreators}
              onChange={(e) => setNum(Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="videosPerCreator">
              Videos per creator
            </label>
            <input
              id="videosPerCreator"
              name="videosPerCreator"
              type="number"
              min={1}
              className="input"
              value={videosPerCreator}
              onChange={(e) => setVideos(Number(e.target.value))}
              required
            />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="payPerCreator">
            Pay per creator (MRU)
          </label>
          <input
            id="payPerCreator"
            name="payPerCreator"
            type="number"
            min={0}
            className="input"
            value={payPerCreator}
            onChange={(e) => setPay(Number(e.target.value))}
            required
          />
          <p className="mt-1 text-xs text-slate-500">
            This is the full amount each creator receives. The platform fee is
            added on top, so creators always get their promised pay.
          </p>
        </div>

        {/* Live total preview */}
        <div className="rounded-xl bg-slate-50 p-4 text-sm">
          <Row label={`Creators (${numCreators || 0} × ${formatMoney(payPerCreator || 0)})`} value={formatMoney(creatorPayTotal)} />
          <Row
            label={`Platform fee (${DEFAULT_PLATFORM_FEE_PERCENT}%)`}
            value={formatMoney(platformFee)}
          />
          <div className="my-2 border-t border-slate-200" />
          <Row label="You pay today" value={formatMoney(total)} bold />
        </div>
      </div>

      <button className="btn-primary w-full" type="submit">
        Continue to payment
      </button>
    </form>
  );
}

function Row({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className={bold ? "font-semibold text-slate-900" : "text-slate-600"}>
        {label}
      </span>
      <span className={bold ? "font-bold text-brand" : "text-slate-800"}>
        {value}
      </span>
    </div>
  );
}
