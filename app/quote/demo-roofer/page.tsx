"use client";

import { useState } from "react";
import Link from "next/link";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "CT",
  zip: "",
};

export default function DemoRooferQuotePage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      // Demo only: we’re not sending anywhere yet.
      // Next step (when you’re ready): connect this to Formspree or your own API route.
      await new Promise((r) => setTimeout(r, 600));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Demo Roofer Quote</h1>
          <Link href="/" className="text-sm underline">
            Home
          </Link>
        </div>

        <p className="text-gray-600">
          This is a starter quote intake page. It captures the basics and can be wired to email/API next.
        </p>

        <form onSubmit={onSubmit} className="rounded-xl border p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Full Name">
              <input
                className="w-full rounded-lg border px-3 py-2"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                required
              />
            </Field>

            <Field label="Email">
              <input
                type="email"
                className="w-full rounded-lg border px-3 py-2"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                required
              />
            </Field>

            <Field label="Phone">
              <input
                className="w-full rounded-lg border px-3 py-2"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="(203) 555-1234"
              />
            </Field>

            <Field label="State">
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={form.state}
                onChange={(e) => update("state", e.target.value)}
              >
                <option value="CT">CT</option>
                <option value="RI">RI</option>
                <option value="MA">MA</option>
                <option value="NY">NY</option>
                <option value="NJ">NJ</option>
              </select>
            </Field>
          </div>

          <Field label="Street Address">
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              required
            />
          </Field>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="City">
              <input
                className="w-full rounded-lg border px-3 py-2"
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                required
              />
            </Field>

            <Field label="ZIP">
              <input
                className="w-full rounded-lg border px-3 py-2"
                value={form.zip}
                onChange={(e) => update("zip", e.target.value)}
                required
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-lg bg-black px-4 py-3 text-white hover:opacity-90 disabled:opacity-50"
          >
            {status === "submitting" ? "Submitting..." : "Get Quote (Demo)"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-700">
              Success (demo). Next step: connect this to email/Formspree or your backend.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">
              Something went wrong. Try again.
            </p>
          )}
        </form>

        <div className="text-sm text-gray-600">
          Want the button on your homepage to go here? Link it to:{" "}
          <span className="font-mono">/quote/demo-roofer</span>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <div className="text-sm font-medium">{label}</div>
      {children}
    </label>
  );
}
