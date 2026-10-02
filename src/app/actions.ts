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

  // TODO: forward the request to Luke's phone (SMS via Twilio, or an email-to-text service).
  console.log("New booking request", booking);

  return {
    status: "success",
    message: `Thanks ${booking.name}! Luke will be in touch shortly to confirm your hit.`,
  };
}
