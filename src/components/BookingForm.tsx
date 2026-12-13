"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { STYLISTS } from "@/data/kova";

const SERVICES = [
  "Signature cut",
  "Skin fade and beard",
  "Full balayage",
  "Long cut and blow dry",
  "Curl reshape",
  "Hot towel shave",
  "Scalp detox ritual",
];

export function BookingForm({ defaultStylist = "No preference" }: { defaultStylist?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [stylist, setStylist] = useState(defaultStylist);
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[6px] border border-[#c2b8ab]/60 bg-white p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-[#1f1c19]" strokeWidth={1.5} />
        <h3 className="font-display mt-4 text-[22px] font-medium text-[#1f1c19]">
          Chair request received
        </h3>
        <p className="mt-2 max-w-[340px] text-[14px] leading-relaxed text-[#6b635b]">
          Thanks {name || "there"} — we’ll confirm your{" "}
          <span className="font-medium text-[#1f1c19]">{service}</span> slot
          within the hour.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="btn-kova-outline mt-6"
        >
          Book another chair
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="rounded-[6px] border border-[#c2b8ab]/60 bg-white p-6 sm:p-8"
    >
      <p className="text-[12px] text-[#6b635b]">
        Fields marked with * are required.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="kova-name" className="block text-[13px] font-medium text-[#1f1c19]">
            Name *
          </label>
          <input
            id="kova-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="kova-phone" className="block text-[13px] font-medium text-[#1f1c19]">
            Phone *
          </label>
          <input
            id="kova-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+61 400 000 000"
            className="mt-1.5 w-full rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="kova-date" className="block text-[13px] font-medium text-[#1f1c19]">
            Preferred date *
          </label>
          <input
            id="kova-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="kova-service" className="block text-[13px] font-medium text-[#1f1c19]">
            Choose a service
          </label>
          <select
            id="kova-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="kova-stylist" className="block text-[13px] font-medium text-[#1f1c19]">
          Preferred stylist
        </label>
        <select
          id="kova-stylist"
          value={stylist}
          onChange={(e) => setStylist(e.target.value)}
          className="mt-1.5 w-full rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
        >
          <option value="No preference">No preference</option>
          {STYLISTS.map((st) => (
            <option key={st.slug} value={st.name}>
              {st.name} — {st.role}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="kova-notes" className="block text-[13px] font-medium text-[#1f1c19]">
          Anything we should know?
        </label>
        <textarea
          id="kova-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Hair texture, reference inspiration, or timing notes"
          className="mt-1.5 w-full resize-none rounded-[4px] border border-[#c2b8ab] bg-[#f7f5f0] px-3.5 py-2.5 text-[14px] text-[#1f1c19] focus:border-[#1f1c19] focus:outline-none"
        />
      </div>

      <button type="submit" className="btn-kova-submit mt-5 w-full">
        <span>Request an appointment</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
