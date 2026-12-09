import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export function ContactForm({ endpoint }: { endpoint: string }) {
  const [submitting, setSubmitting] = useState(false);
  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`Contact form request failed (${response.status}).`);
      }
      form.reset();
      toast.success("Message sent");
    } catch (error) {
      console.error("Could not send contact form:", error);
      toast.error("Could not send your message. Please email me directly.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <form className="contact-form" onSubmit={submitContact}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" minLength={10} required />
      </label>
      <button
        className="portfolio-button is-primary"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
