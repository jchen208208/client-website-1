"use server";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const booking = {
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    preferredTime: get("preferredTime"),
    goals: get("goals"),
  };

  if (!booking.name || !booking.phone || !booking.email || !booking.preferredTime) {
    return { status: "error", message: "Please fill in all required fields." };
  }

  // Emails Luke through Resend (resend.com) so his phone gets a notification. Needs
  // RESEND_API_KEY and BOOKING_TO in .env.local, and hitwithluke.com verified in Resend.
  const { RESEND_API_KEY, BOOKING_TO } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO) {
    console.error("Booking email is not configured; request was:", booking);
    return { status: "error", message: "Something went wrong sending your request. Please try again soon." };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Hit with Luke website <bookings@hitwithluke.com>",
        to: BOOKING_TO,
        reply_to: booking.email,
        subject: `New hit request: ${booking.name}`,
        text: [
          `Name: ${booking.name}`,
          `Phone: ${booking.phone}`,
          `Email: ${booking.email}`,
          `Preferred time: ${booking.preferredTime}`,
          `Goals / questions: ${booking.goals || "(none)"}`,
        ].join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (error) {
    console.error("Failed to send booking email", error);
    return { status: "error", message: "Something went wrong sending your request. Please try again soon." };
  }

  return {
    status: "success",
    message: `Thanks ${booking.name}!\nLuke will be in touch shortly to confirm your hit.`,
  };
}
