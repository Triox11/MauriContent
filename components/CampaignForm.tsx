"use client";

import { useState } from "react";
import { createCampaign } from "@/lib/actions";
import { costCampaign, formatMoney, DEFAULT_PLATFORM_FEE_PERCENT } from "@/lib/money";

interface Texts {
  titleLabel: string; titlePh: string;
  nicheLabel: string; nichePh: string;
  briefLabel: string; briefPh: string;
  numCreators: string; videosEach: string;
  pay: string; payHelp: string;
  creatorsLabel: string; platformFee: string; youPay: string;
  continue: string;
}

export default function CampaignForm({ texts }: { texts: Texts }) {
  const [payPerCreator, setPay] = useState(2000);
  const [numCreators, setNum] = useState(3);
  const [videosPerCreator, setVideos] = useState(1);

  const { creatorPayTotal, platformFee, total } = costCampaign(
    payPerCreator || 0,
    numCreators || 0,
    DEFAULT_PLATFORM_FEE_PERCENT
  );

  return (
    <form action={createCampaign} className="space-y-4">
      {/* Content brief */}
      <div className="glass p-6 space-y-5">
        <Field id="title" name="title" label={texts.titleLabel} placeholder={texts.titlePh} required />
        <Field id="niche" name="niche" label={texts.nicheLabel} placeholder={texts.nichePh} required />
        <div>
          <label className="label" htmlFor="brief">{texts.briefLabel}</label>
          <textarea
            id="brief"
            name="brief"
            className="input min-h-[120px]"
            placeholder={texts.briefPh}
            required
          />
        </div>
      </div>

      {/* Numbers + live total preview */}
      <div className="glass p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="numCreators">{texts.numCreators}</label>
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
            <label className="label" htmlFor="videosPerCreator">{texts.videosEach}</label>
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
          <label className="label" htmlFor="payPerCreator">{texts.pay}</label>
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
          <p className="mt-1.5 text-xs text-slate-500">{texts.payHelp}</p>
        </div>

        {/* Live total */}
        <div className="rounded-xl border border-teal-500/20 bg-teal-500/[0.06] p-4 space-y-2">
          <PriceRow
            label={`${texts.creatorsLabel} (${numCreators || 0} × ${formatMoney(payPerCreator || 0)})`}
            value={formatMoney(creatorPayTotal)}
          />
          <PriceRow
            label={`${texts.platformFee} (${DEFAULT_PLATFORM_FEE_PERCENT}%)`}
            value={formatMoney(platformFee)}
          />
          <div className="border-t border-teal-500/20 my-1" />
          <PriceRow label={texts.youPay} value={formatMoney(total)} bold />
        </div>
      </div>

      <button className="btn-primary w-full py-3" type="submit">
        {texts.continue}
      </button>
    </form>
  );
}

function Field({
  id, name, label, placeholder, required,
}: {
  id: string; name: string; label: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} name={name} className="input" placeholder={placeholder} required={required} />
    </div>
  );
}

function PriceRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className={bold ? "text-sm font-semibold text-white" : "text-sm text-slate-400"}>
        {label}
      </span>
      <span className={bold ? "font-bold text-teal-400 text-base" : "text-sm font-medium text-slate-200"}>
        {value}
      </span>
    </div>
  );
}
