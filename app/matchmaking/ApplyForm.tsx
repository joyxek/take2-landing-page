"use client";
// Matchmaking application form, then payment.
// Shown beside the tier card the applicant picked (see TierStage.tsx).
// After a successful application, the applicant is sent to their tier's Stripe Payment Link
// (set per tier in app/copy.ts or the Notion "Site Copy" table: keys match.pay.1/2/3).
import { useEffect, useRef, useState } from "react";

export type TierOption = {
  value: string;
  label: string;
  payment: { label: string; url: string }; // url is "" until a Stripe link is set
  reviewed: boolean; // true when applications are reviewed before acceptance (Diamond)
};
type Errors = Partial<Record<string, string>>;

// Only send people to real Stripe payment pages, never anywhere else.
const isStripeLink = (url: string) => /^https:\/\/(buy|checkout)\.stripe\.com\//.test(url);

// Phone photos are often 5–10 MB. Shrink to at most 1600px on the long side as a JPEG before sending.
// If the browser can't read the image (e.g. some HEIC files), send the original when it's small enough.
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
async function preparePhoto(file: File): Promise<Blob | null> {
  try {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
    img.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.86));
    if (blob && blob.size <= MAX_PHOTO_BYTES) return blob;
  } catch { /* fall through */ }
  return file.size <= MAX_PHOTO_BYTES ? file : null;
}

function paymentUrl(base: string, email: string, ref: string) {
  const u = new URL(base);
  u.searchParams.set("prefilled_email", email);
  u.searchParams.set("client_reference_id", ref);
  return u.toString();
}

export default function ApplyForm({ tier: selected, textConsent }: { tier: TierOption; textConsent: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "redirecting" | "sent" | "failed">("idle");
  const canPay = !!selected && isStripeLink(selected.payment.url);
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);

  async function onPhoto(ev: React.ChangeEvent<HTMLInputElement>) {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setErrors((e) => ({ ...e, photo: "Choose a photo (JPG or PNG)" })); return; }
    const blob = await preparePhoto(file);
    if (!blob) { setErrors((e) => ({ ...e, photo: "That photo is too large. Try a smaller one." })); return; }
    setPhoto({ blob, url: URL.createObjectURL(blob) });
    setErrors(({ photo: _, ...rest }) => rest);
  }

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const val = (k: string) => String(data.get(k) ?? "").trim();
    if (!val("firstName")) e.firstName = "First name is required";
    if (!val("lastName")) e.lastName = "Last name is required";
    if (!val("phone")) e.phone = "Phone is required";
    else if (val("phone").replace(/\D/g, "").length < 10) e.phone = "Enter a full phone number";
    if (!val("email")) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) e.email = "Enter a valid email";
    if (!val("linkedin") && !val("instagram")) e.socials = "Add your LinkedIn or Instagram so we can get to know you";
    if (!photo) e.photo = "Add a clear photo of you";
    if (!val("tier")) e.tier = "Choose a membership";
    if (val("tier") && !data.get("nonRefundable")) e.nonRefundable = "Confirm you understand the payment is non-refundable";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    // One reference ties the application to its Stripe payment.
    const ref = `t2_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    data.set("reference", ref);
    data.delete("photo");
    if (photo) data.set("photo", photo.blob, "photo.jpg");
    setStatus("sending");
    try {
      const res = await fetch("/api/apply", { method: "POST", body: data });
      if (!res.ok) return setStatus("failed");
      if (canPay) {
        setStatus("redirecting");
        window.location.assign(paymentUrl(selected.payment.url, String(data.get("email")).trim(), ref));
      } else {
        setStatus("sent");
      }
    } catch {
      setStatus("failed");
    }
  }

  if (!selected) return null;

  if (status === "redirecting") {
    return (
      <div className="apply-done" role="status">
        <h3>Application received.</h3>
        <p>Taking you to secure payment for your {selected.payment.label}…</p>
      </div>
    );
  }
  if (status === "sent") {
    return (
      <div className="apply-done" role="status">
        <h3>Thank you. We've got your application.</h3>
        <p>We'll email you a secure link to complete your {selected.payment.label}.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="apply-error" id={`${k}-error`}>{errors[k]}</p>;
  const invalid = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const field = (key: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, errKey = key) => (
    <label className="intake-field">
      <span>{label}</span>
      <input name={key} {...props} {...invalid(errKey)} />
      {errKey === key && err(key)}
    </label>
  );

  return (
    <form ref={formRef} className="apply-form intake-form" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="tier" value={selected.value} />
      <div className="intake-grid">
        {field("firstName", "First name", { autoComplete: "given-name" })}
        {field("lastName", "Last name", { autoComplete: "family-name" })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        {field("instagram", "Instagram", { placeholder: "@" }, "socials")}
        {field("linkedin", "LinkedIn", { type: "url", placeholder: "linkedin.com/in/" }, "socials")}
        {err("socials")}
      </div>

      <div className="intake-photo">
        <span className="intake-photo-label">Photo</span>
        <label className={`intake-photo-drop${photo ? " has-photo" : ""}`}>
          <input className="sr-only" type="file" name="photo" accept="image/*" onChange={onPhoto} {...invalid("photo")} />
          <span className="intake-photo-thumb" aria-hidden="true">
            {photo && <img src={photo.url} alt="" />}
          </span>
          <span className="intake-photo-text">
            <strong>{photo ? "Change photo" : "Upload a clear photo of you"}</strong>
            <small>A recent headshot with your face clearly visible.</small>
          </span>
        </label>
        {err("photo")}
      </div>

      <div className="apply-pay">
        <p className="apply-pay-line"><span>Due today</span><strong key={selected.value} className="intake-swap">{selected.payment.label}</strong></p>
        <label className="apply-check">
          <input type="checkbox" name="nonRefundable" value="yes" {...invalid("nonRefundable")} />
          <span>
            {selected.reviewed
              ? <>My {selected.payment.label} counts toward my first month. I understand it&rsquo;s non-refundable, even if my application isn&rsquo;t accepted, as it covers my profile review and one-on-one.</>
              : /deposit/i.test(selected.payment.label)
                ? <>My {selected.payment.label} counts toward my first month. I understand it&rsquo;s non-refundable.</>
                : <>I understand my {selected.payment.label} is non-refundable.</>}
          </span>
        </label>
        {err("nonRefundable")}
      </div>
      <label className="apply-check">
        <input type="checkbox" name="textConsent" value="yes" />
        <span>{textConsent}</span>
      </label>
      <button className="intake-submit" type="submit" disabled={status === "sending"}>
        <span>{status === "sending" ? "Sending…" : "Submit"}</span> <span aria-hidden="true">→</span>
      </button>
      {status === "failed" && <p className="apply-error" role="alert">Something went wrong sending your application. Try again, or email hello@take2.social.</p>}
    </form>
  );
}
