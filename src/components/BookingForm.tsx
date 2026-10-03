"use client";

import { useActionState } from "react";
import { submitBooking, type BookingState } from "@/app/actions";

const initialState: BookingState = { status: "idle" };

const inputClass =
  "w-full rounded-xl border-2 border-white/60 bg-black/10 px-4 py-3 text-white placeholder:text-white/85 focus:border-ball focus:outline-none";

export default function BookingForm() {
  const [state, formAction, pending] = useActionState(submitBooking, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border-2 border-ball p-8 text-center text-lg" role="status">
        {state.message}
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-4 md:grid-cols-2">
      <div className="grid gap-4">
        <label className="sr-only" htmlFor="name">Name</label>
        <input id="name" name="name" placeholder="Name" required autoComplete="name" className={inputClass} />

        <label className="sr-only" htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" placeholder="Phone number" required autoComplete="tel" className={inputClass} />

        <label className="sr-only" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Email" required autoComplete="email" className={inputClass} />

        <label className="sr-only" htmlFor="preferredTime">Preferred date / time</label>
        <input id="preferredTime" name="preferredTime" placeholder="Preferred date / time (e.g. Sat mornings)" required className={inputClass} />
      </div>

      <div>
        <label className="sr-only" htmlFor="goals">Your goals / questions (optional)</label>
        <textarea
          id="goals"
          name="goals"
          placeholder="Your goals / questions (optional)"
          className={`${inputClass} h-full min-h-40 resize-none`}
        />
      </div>

      {state.status === "error" && (
        <p className="font-semibold text-ball md:col-span-2" role="alert">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-navy px-6 py-3.5 font-medium text-white transition hover:brightness-125 disabled:opacity-60 md:col-span-2"
      >
        {pending ? "Sending…" : "Send Request"}
      </button>
    </form>
  );
}
