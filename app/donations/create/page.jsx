"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

import Button from "@/components/Button";
import Input from "@/components/Input";
import { useAuthContext } from "@/contexts/AuthProvider";
import api from "@/lib/api";

export default function CreateDonationPage() {
  const router = useRouter();
  const { user, token } = useAuthContext();
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  if (!token) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-700 dark:border-rose-800 dark:bg-rose-900/20 dark:text-rose-400">
        You must be logged in to create a donation.
      </div>
    );
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      await api.donations.create(formData);
      setStatus("success");
      setTimeout(() => router.push("/donations"), 1500);
    } catch (err) {
      setError(err.message || "Failed to create donation");
      setStatus("error");
    }
  };

  return (
    <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-500">
          Donation Intake
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
          Log surplus food
        </h1>
        <p className="text-sm text-slate-500">
          Capture food details and attach a reference photo.
        </p>
      </div>

      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={handleSubmit}
        aria-live="polite"
      >
        <Input id="title" name="title" label="Donation Title" required />
        <Input
          id="category"
          name="category"
          label="Category"
          placeholder="e.g., Prepared meals"
          required
        />
        <Input
          id="quantity_lbs"
          name="quantity_lbs"
          label="Quantity"
          type="number"
          step="0.1"
          required
        />
        <Input
          id="unit"
          name="unit"
          label="Unit"
          placeholder="lbs"
          required
        />
        <Input
          id="location"
          name="location"
          label="Pickup Location"
          placeholder="123 Main St, City, State"
          required
        />
        <Input
          id="expiry_date"
          name="expiry_date"
          label="Expiry Date & Time"
          type="datetime-local"
          required
        />
        <div className="md:col-span-2">
          <Input
            id="notes"
            name="notes"
            label="Notes (optional)"
            placeholder="Any additional details about the donation"
          />
        </div>
        <div className="md:col-span-2">
          <label
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
            htmlFor="image"
          >
            Reference Photo
          </label>
          <input
            id="image"
            className="mt-2 w-full cursor-pointer rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-sm text-slate-500 file:rounded-full file:border-0 file:bg-emerald-500 file:px-4 file:py-2 file:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
          />
          <p className="mt-2 text-xs text-slate-500">
            Upload a photo so recipients can verify the donation.
          </p>
        </div>
        <div className="md:col-span-2 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            {preview && (
              <Image
                src={preview}
                alt="Donation preview"
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl object-cover"
              />
            )}
            <p className="text-sm text-slate-500">
              {preview ? "Ready to upload" : "No image selected"}
            </p>
          </div>
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Creating..." : "Create Donation"}
          </Button>
        </div>
      </form>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-900/20 dark:text-rose-400" role="alert">
          {error}
        </div>
      )}

      {status === "success" && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400" role="status">
          Donation created successfully! Redirecting...
        </div>
      )}
    </div>
  );
}

