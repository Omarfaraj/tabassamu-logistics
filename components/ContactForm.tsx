"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { t } = useLanguage();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(json.error || t.form.fallbackError);
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : t.form.fallbackError);
    }
  }

  if (status === "success") {
    return (
      <div
        className="card"
        role="status"
        style={{ padding: 32, textAlign: "center", alignItems: "center" }}
      >
        <h3 className="card-title" style={{ fontSize: 20 }}>
          {t.form.successTitle}
        </h3>
        <p className="card-body" style={{ maxWidth: "40ch" }}>
          {t.form.successBody}
        </p>
      </div>
    );
  }

  return (
    <form className="grid-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      />

      <div className="field span-2">
        <label htmlFor="name">{t.form.name}</label>
        <input
          className="input"
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          placeholder={t.form.namePlaceholder}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="phone">{t.form.phone}</label>
        <input
          className="input"
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
          placeholder={t.form.phonePlaceholder}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="email">{t.form.email}</label>
        <input
          className="input"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder={t.form.emailPlaceholder}
        />
      </div>
      <div className="field">
        <label htmlFor="origin">{t.form.origin}</label>
        <input
          className="input"
          id="origin"
          name="origin"
          type="text"
          maxLength={120}
          placeholder={t.form.originPlaceholder}
        />
      </div>
      <div className="field">
        <label htmlFor="destination">{t.form.destination}</label>
        <input
          className="input"
          id="destination"
          name="destination"
          type="text"
          maxLength={120}
          placeholder={t.form.destinationPlaceholder}
        />
      </div>
      <div className="field span-2">
        <label htmlFor="cargo">{t.form.cargo}</label>
        <input
          className="input"
          id="cargo"
          name="cargo"
          type="text"
          maxLength={300}
          placeholder={t.form.cargoPlaceholder}
        />
      </div>
      <div className="field span-2">
        <label htmlFor="message">{t.form.message}</label>
        <textarea
          className="input"
          id="message"
          name="message"
          rows={4}
          maxLength={4000}
          placeholder={t.form.messagePlaceholder}
          required
        />
      </div>
      <div className="span-2">
        <button
          type="submit"
          className="btn btn-primary btn-block"
          style={{ fontSize: 15, padding: 12 }}
          disabled={status === "sending"}
        >
          {status === "sending" ? t.form.sending : t.form.submit}
        </button>
        {status === "error" && (
          <p role="alert" style={{ color: "#a83232", fontSize: 13, marginTop: 10, marginBottom: 0 }}>
            {errorMsg}
          </p>
        )}
      </div>
    </form>
  );
}
