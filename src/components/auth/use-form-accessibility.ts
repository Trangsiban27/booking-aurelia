"use client";

import { useEffect, useRef } from "react";

interface DirtyMeta {
  hasInteracted: boolean;
  hasBlurred: boolean;
}

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function isFormControl(el: EventTarget | null): el is FormControl {
  return (
    el instanceof HTMLInputElement ||
    el instanceof HTMLSelectElement ||
    el instanceof HTMLTextAreaElement
  );
}

function linkError(el: FormControl, shown: boolean) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
}

function spokenText(node: HTMLElement): string {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy
    .querySelectorAll('[role="img"][aria-label]')
    .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
  return (copy.textContent || "").replace(/\s+/g, " ").trim();
}

/**
 * Synchronizes :user-invalid visual state with aria-invalid, dynamic aria-describedby,
 * a polite live-region announcer, and a WeakMap fallback for browsers lacking :user-invalid.
 */
export function useAccessibleFormValidation(
  formRef: React.RefObject<HTMLFormElement | null>
) {
  const announcerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap<FormControl, DirtyMeta>();
    const flagged = new WeakSet<FormControl>();
    const announced = new WeakSet<FormControl>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: FormControl | undefined;

    const announceError = (el: FormControl) => {
      const errorId = el.dataset.error;
      const announcer = announcerRef.current;
      if (!errorId || !announcer) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;

      const labelText = el.labels?.[0]
        ? `${spokenText(el.labels[0])}: `
        : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText + spokenText(errorEl);
        }
      }, 500);
    };

    const syncControlAria = (
      el: FormControl,
      isInvalid: boolean,
      announce: boolean
    ) => {
      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          if (announcerRef.current) announcerRef.current.textContent = "";
        }
      }
    };

    const syncNative = (el: FormControl, announce = false) => {
      const invalid = el.matches(":user-invalid");
      syncControlAria(el, invalid, announce);
    };

    const syncFallback = (el: FormControl, announce = false) => {
      const isValid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !isValid);
      el.classList.toggle("user-valid-fallback", isValid);
      syncControlAria(el, !isValid, announce);
    };

    form
      .querySelectorAll<FormControl>("input, select, textarea")
      .forEach((el) => {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      });

    const onBlur = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (supportsUserInvalid) {
        syncNative(e.target, true);
        return;
      }
      const meta = dirtyState.get(e.target) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      meta.hasBlurred = true;
      dirtyState.set(e.target, meta);
      if (meta.hasInteracted) syncFallback(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (supportsUserInvalid) {
        if (e.target.hasAttribute("aria-invalid")) syncNative(e.target, false);
        return;
      }
      const meta = dirtyState.get(e.target) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      meta.hasInteracted = true;
      dirtyState.set(e.target, meta);
      if (meta.hasBlurred) syncFallback(e.target, false);
    };

    const onChange = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (supportsUserInvalid) {
        syncNative(e.target, true);
        return;
      }
      const meta = dirtyState.get(e.target) ?? {
        hasInteracted: false,
        hasBlurred: false,
      };
      meta.hasInteracted = true;
      meta.hasBlurred = true;
      dirtyState.set(e.target, meta);
      syncFallback(e.target, true);
    };

    const onInvalid = (e: Event) => {
      if (!isFormControl(e.target)) return;
      announced.add(e.target);
      if (supportsUserInvalid) {
        syncNative(e.target, false);
        return;
      }
      dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      syncFallback(e.target, false);
    };

    const onReset = () => {
      setTimeout(() => {
        form
          .querySelectorAll<FormControl>("input, select, textarea")
          .forEach((el) => {
            dirtyState.delete(el);
            el.classList.remove("user-invalid-fallback", "user-valid-fallback");
            syncControlAria(el, false, false);
          });
      });
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, [formRef]);

  return { announcerRef };
}
