"use server";

import nodemailer from "nodemailer";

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

  // Emails Luke from a Gmail account (an app password, not the real one) so his phone gets a
  // notification. Needs GMAIL_USER, GMAIL_APP_PASSWORD and BOOKING_TO in .env.local.
  const { GMAIL_USER, GMAIL_APP_PASSWORD, BOOKING_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !BOOKING_TO) {
    console.error("Booking email is not configured; request was:", booking);
    return { status: "error", message: "Something went wrong sending your request. Please try again soon." };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });
    await transporter.sendMail({
      from: `"Hit with Luke website" <${GMAIL_USER}>`,
      to: BOOKING_TO,
      replyTo: booking.email,
      subject: `New hit request: ${booking.name}`,
      text: [
        `Name: ${booking.name}`,
        `Phone: ${booking.phone}`,
        `Email: ${booking.email}`,
        `Preferred time: ${booking.preferredTime}`,
        `Goals / questions: ${booking.goals || "(none)"}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Failed to send booking email", error);
    return { status: "error", message: "Something went wrong sending your request. Please try again soon." };
  }

  return {
    status: "success",
    message: `Thanks ${booking.name}! Luke will be in touch shortly to confirm your hit.`,
  };
}
