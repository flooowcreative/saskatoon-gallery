"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  initialSubmissionState,
  submitArtwork,
} from "../actions/submitArtwork";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button className="button button--primary" disabled={pending} type="submit">
      {pending ? "Sending for review..." : "Submit for review"}
    </button>
  );
}

export function SubmitForm() {
  const [state, formAction] = useActionState(submitArtwork, initialSubmissionState);

  return (
    <form action={formAction} className="submission-form">
      <div className="form-grid">
        <label className="field">
          <span>Artwork title</span>
          <input name="title" placeholder="If unknown, describe the wall or work" required />
        </label>

        <label className="field">
          <span>Artist name</span>
          <input name="artistName" placeholder="Optional if unknown" />
        </label>

        <label className="field">
          <span>Medium</span>
          <input name="medium" placeholder="Spray paint, wheatpaste, mosaic..." />
        </label>

        <label className="field">
          <span>Dimensions</span>
          <input name="dimensions" placeholder="Approximate is fine" />
        </label>

        <label className="field">
          <span>Installation date</span>
          <input name="installationDate" type="date" />
        </label>

        <label className="field">
          <span>Neighborhood</span>
          <input name="neighborhood" placeholder="Riversdale, Nutana, Downtown..." required />
        </label>

        <label className="field field--wide">
          <span>Location</span>
          <input
            name="locationName"
            placeholder="Wall name, nearby intersection, alley, building, or landmark"
            required
          />
        </label>

        <label className="field">
          <span>Latitude</span>
          <input name="latitude" placeholder="52.1332" required step="0.000001" type="number" />
        </label>

        <label className="field">
          <span>Longitude</span>
          <input
            name="longitude"
            placeholder="-106.6700"
            required
            step="0.000001"
            type="number"
          />
        </label>

        <label className="field field--wide">
          <span>Description</span>
          <textarea
            name="description"
            placeholder="Tell us what stands out, what it depicts, and any context that would help the review."
            required
            rows={5}
          />
        </label>

        <label className="field field--wide">
          <span>Artist bio or context</span>
          <textarea
            name="artistBio"
            placeholder="Optional artist background, public art program notes, or context about the piece."
            rows={4}
          />
        </label>

        <label className="field">
          <span>Artist website</span>
          <input name="artistWebsite" placeholder="https://..." type="url" />
        </label>

        <label className="field">
          <span>Artist social</span>
          <input name="artistSocial" placeholder="https://instagram.com/..." type="url" />
        </label>

        <label className="field field--wide">
          <span>Your photo</span>
          <input accept="image/*" name="primaryImage" required type="file" />
        </label>

        <label className="field">
          <span>Your name</span>
          <input name="submitterName" required />
        </label>

        <label className="field">
          <span>Your email</span>
          <input name="submitterEmail" required type="email" />
        </label>

        <label className="field field--wide">
          <span>Notes for the reviewer</span>
          <textarea
            name="submitterNotes"
            placeholder="Add links, extra context, or anything that would help confirm the work."
            rows={3}
          />
        </label>
      </div>

      <label className="checkbox">
        <input name="termsConfirmed" type="checkbox" />
        <span>
          I confirm that I took the attached photo or have permission to share it for review.
        </span>
      </label>

      <div className="form-actions">
        <SubmitButton />
        {state.status !== "idle" ? (
          <p className={`form-message form-message--${state.status}`}>{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
