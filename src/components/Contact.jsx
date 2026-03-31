import { useState } from "react";
import emailjs from "emailjs-com";
import { GOLD, BLACK, COMPANY } from "../data/constants";
import { PhoneIcon, MailIcon, MapPinIcon, SendIcon } from "./Icons";
import { SERVICE_OPTIONS } from "../data/siteData";

// Initialize EmailJS with environment variable
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

// ── Contact info row ──────────────────────────────────────────────────────────
function InfoRow({ icon, label, value }) {
  return (
    <div className="flex gap-4 items-start mb-6">
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{
          width: 40, height: 40,
          borderRadius: "50%",
          background: "rgba(212,175,55,0.1)",
          border: "1px solid rgba(212,175,55,0.3)",
          color: GOLD,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          className="font-condensed uppercase mb-1"
          style={{ fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.35)" }}
        >
          {label}
        </div>
        <div className="text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
          {value}
        </div>
      </div>
    </div>
  );
}

// ── Form label ────────────────────────────────────────────────────────────────
function FormLabel({ children }) {
  return (
    <label
      className="block font-condensed uppercase mb-2"
      style={{ fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.45)" }}
    >
      {children}
    </label>
  );
}

// ── Contact Section ───────────────────────────────────────────────────────────
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", org: "",
    service: "General Inquiry", message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  // Validate form data
  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name";
    if (!formData.email.trim()) return "Please enter your email";
    if (!formData.email.includes("@")) return "Please enter a valid email";
    if (!formData.phone.trim()) return "Please enter your phone number";
    if (!formData.message.trim()) return "Please enter a message";
    return "";
  };

  const handleSubmit = async () => {
    // Validate form
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Verify environment variables are loaded
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        console.error("EmailJS Configuration Error:", {
          serviceId: serviceId ? "✓ Loaded" : "✗ Missing",
          templateId: templateId ? "✓ Loaded" : "✗ Missing",
          publicKey: publicKey ? "✓ Loaded" : "✗ Missing",
        });
        setError("Configuration error. Please contact support.");
        setLoading(false);
        return;
      }

      // Send email using EmailJS
      const emailParams = {
        to_email: "garudassnc@gmail.com",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        organization: formData.org || "Not specified",
        service_type: formData.service,
        message: formData.message,
        reply_to: formData.email,
      };

      console.log("Sending EmailJS request with params:", {
        service: serviceId,
        template: templateId,
        hasPublicKey: !!publicKey,
        params: emailParams,
      });

      // Send using EmailJS with explicit public key parameter
      const response = await emailjs.send(
        serviceId,
        templateId,
        emailParams,
        publicKey
      );

      console.log("EmailJS Response:", response);

      if (response.status === 200) {
        setSent(true);
        // Reset form
        setFormData({
          name: "", email: "", phone: "", org: "",
          service: "General Inquiry", message: "",
        });
        // Hide success message after 5 seconds
        setTimeout(() => setSent(false), 5000);
      }
    } catch (err) {
      console.error("EmailJS Error Details:", {
        message: err.message,
        status: err.status,
        text: err.text,
        fullError: err,
      });
      
      // Provide specific error message based on error type
      let errorMsg = "Failed to send message. Please try again or contact us directly.";
      if (err.status === 401 || err.status === 403) {
        errorMsg = "Authentication failed. Please check your EmailJS configuration.";
      } else if (err.status === 400) {
        errorMsg = "Invalid request. Please check the form data and try again.";
      } else if (err.message && err.message.includes("Failed to fetch")) {
        errorMsg = "Network error. Please check your connection and try again.";
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ background: BLACK, padding: "100px 32px" }}>
      <div className="max-w-content mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>Get In Touch</div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            Secure Your <span className="gold-text">Assets Today</span>
          </h2>
          <p className="reveal mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            Book your Free Confidential Site Assessment Today.
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {/* ── Contact Info Panel ─────────────────────────────────────── */}
          <div
            className="founder-card reveal flex flex-col gap-8"
            style={{ padding: 40 }}
          >
            <div>
              <div
                className="font-condensed uppercase mb-6"
                style={{ fontSize: 15, letterSpacing: 3, color: GOLD }}
              >
                Contact Information
              </div>
              <InfoRow icon={<PhoneIcon size={18} />}  label="CALL US"        value={COMPANY.phone}    />
              <InfoRow icon={<MailIcon size={18} />}   label="EMAIL US"       value={COMPANY.email}    />
              <InfoRow icon={<MapPinIcon size={18} />} label="HEADQUARTERS"   value={COMPANY.location} />
            </div>

            <div style={{ height: 1, background: "rgba(212,175,55,0.15)" }} />

            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
              Available 24/7 for emergency security consultations
            </p>

            <a
              href={COMPANY.phoneHref}
              className="cta-btn text-center"
              style={{ padding: "12px 32px", letterSpacing: 2, width: "fit-content" }}
            >
              CALL NOW
            </a>
          </div>

          {/* ── Consultation Form ──────────────────────────────────────── */}
          <div className="founder-card reveal" style={{ padding: 40 }}>
            <div
              className="font-condensed uppercase mb-7"
              style={{ fontSize: 15, letterSpacing: 3, color: GOLD }}
            >
              Request Consultation
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              {/* Name */}
              <div>
                <FormLabel>NAME *</FormLabel>
                <input
                  className="contact-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={update("name")}
                />
              </div>

              {/* Email + Phone */}
              <div className="contact-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <FormLabel>EMAIL *</FormLabel>
                  <input
                    className="contact-input"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={update("email")}
                  />
                </div>
                <div>
                  <FormLabel>PHONE *</FormLabel>
                  <input
                    className="contact-input"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={update("phone")}
                  />
                </div>
              </div>

              {/* Organisation */}
              <div>
                <FormLabel>ORGANIZATION</FormLabel>
                <input
                  className="contact-input"
                  placeholder="Company name"
                  value={formData.org}
                  onChange={update("org")}
                />
              </div>

              {/* Service type */}
              <div>
                <FormLabel>SERVICE TYPE *</FormLabel>
                <select
                  className="contact-input"
                  value={formData.service}
                  onChange={update("service")}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <FormLabel>MESSAGE *</FormLabel>
                <textarea
                  className="contact-input"
                  placeholder="Describe your security requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={update("message")}
                  style={{ resize: "vertical" }}
                  disabled={loading}
                />
              </div>

              {/* Error Message */}
              {error && (
                <div
                  style={{
                    padding: "12px 16px",
                    background: "rgba(239, 68, 68, 0.1)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    borderRadius: 4,
                    color: "#EF4444",
                    fontSize: 12,
                  }}
                >
                  {error}
                </div>
              )}

              {/* Success Message */}
              {sent && (
                <div
                  style={{
                    padding: "12px 16px",
                    background: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                    borderRadius: 4,
                    color: "#22C55E",
                    fontSize: 12,
                  }}
                >
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={loading || sent}
                className="cta-btn flex items-center justify-center gap-2 border-none cursor-pointer"
                style={{
                  padding: "12px 32px",
                  letterSpacing: 2,
                  width: "fit-content",
                  opacity: loading || sent ? 0.7 : 1,
                  cursor: loading || sent ? "not-allowed" : "pointer",
                }}
              >
                {sent ? (
                  "✓ MESSAGE SENT!"
                ) : loading ? (
                  "SENDING..."
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <SendIcon />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
