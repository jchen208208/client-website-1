"use client";

import { useActionState } from "react";
import Ticket from "@/components/Ticket";
import { submitBooking, type BookingState } from "@/app/actions";

const initialState: BookingState = { status: "idle" };

const lineClass = "border-0 border-b border-[#14110e]/55";
const inputClass =
  "w-full bg-transparent px-1 py-3 text-[#14110e] placeholder:text-[#14110e]/75 focus:border-court-in focus:outline-none";

export default function BookingForm() {
  const [state, formAction, pending] = useActionState(submitBooking, initialState);

  if (state.status === "success") {
    return (
      <Ticket
        stub={
          <p className="text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-[#1f5a3a]">
            Request sent
          </p>
        }
      >
        <p className="whitespace-pre-line py-6 text-center text-lg" role="status">
          {state.message}
        </p>
      </Ticket>
    );
  }

  return (
    <form action={formAction}>
      <Ticket
        stub={
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-court-in px-5 py-3 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:shadow-lg disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send Request"}
          </button>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-4">
            <label className="sr-only" htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Name" required autoComplete="name" className={`${inputClass} ${lineClass}`} />

            <label className="sr-only" htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" placeholder="Phone number" required autoComplete="tel" className={`${inputClass} ${lineClass}`} />

            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Email" required autoComplete="email" className={`${inputClass} ${lineClass}`} />

            <label className="sr-only" htmlFor="preferredTime">Preferred date / time</label>
            <input id="preferredTime" name="preferredTime" placeholder="Preferred date / time (e.g. Sat mornings)" required className={`${inputClass} ${lineClass}`} />
          </div>

          <div>
            <label className="sr-only" htmlFor="goals">Your goals / questions (optional)</label>
            <textarea
              id="goals"
              name="goals"
              placeholder="Your goals / questions (optional)"
              className={`${inputClass} h-full min-h-40 resize-none border border-solid border-[#14110e]/35 bg-[#14110e]/[0.05] p-3 focus:bg-[#14110e]/[0.03]`}
            />
          </div>
        </div>

        {state.status === "error" && (
          <p className="mt-4 font-semibold text-red-700" role="alert">{state.message}</p>
        )}
      </Ticket>
    </form>
  );
}
