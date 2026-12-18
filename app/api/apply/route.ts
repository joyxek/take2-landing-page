// Receives matchmaking applications from the form on /matchmaking.
// TODO: choose where applications go (Notion table, email, Airtable...) before launch.
// Until then: on your own computer it logs the application and says "sent";
// on the live site it refuses, so no applicant thinks they applied when nothing was saved.

export async function POST(request: Request) {
  const data = await request.formData();
  const field = (k: string) => String(data.get(k) ?? "").trim();
  const required = ["firstName", "lastName", "phone", "email", "tier"];
  const photo = data.get("photo");
  const hasPhoto = photo instanceof File && photo.size > 0 && photo.size <= 5 * 1024 * 1024 && photo.type.startsWith("image/");
  if (required.some((k) => !field(k)) || (!field("linkedin") && !field("instagram")) || field("nonRefundable") !== "yes" || !hasPhoto) {
    return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  if (process.env.NODE_ENV !== "development") {
    return Response.json({ ok: false, error: "Applications are not open yet" }, { status: 503 });
  }

  console.log("[matchmaking application]", {
    name: `${field("firstName")} ${field("lastName")}`,
    phone: field("phone"),
    email: field("email"),
    linkedin: field("linkedin"),
    instagram: field("instagram"),
    tier: field("tier"),
    reference: field("reference"),
    nonRefundableAccepted: field("nonRefundable") === "yes",
    textConsent: field("textConsent") === "yes",
    photo: photo instanceof File ? `${photo.type}, ${Math.round(photo.size / 1024)} KB` : null,
  });
  return Response.json({ ok: true });
}
