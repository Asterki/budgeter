/**
 * Small reusable dialog primitives.
 *
 * Dialogs are dependency-free: the backdrop closes on click, Escape closes the
 * top-most dialog, and the body owns the form. `ConfirmDialog` is the single
 * place destructive actions get confirmed.
 */

import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react';
import { FiX } from 'react-icons/fi';

import { useIsMobile } from './AppShell';
import { BottomSheet } from './BottomSheet';
import { useFocusTrap, useModalEscape } from './modal';

interface DialogProps {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  /** Render in place, as a side panel, instead of as a modal. */
  inline?: boolean;
  /** Wider dialog for long content such as the user manual. */
  wide?: boolean;
  closeDisabled?: boolean;
  initialFocusRef?: RefObject<HTMLElement>;
}

export function Dialog({
  title,
  description,
  onClose,
  children,
  footer,
  inline,
  wide,
  closeDisabled = false,
  initialFocusRef,
}: DialogProps) {
  const titleId = useId();
  const isMobile = useIsMobile();
  const modalRef = useRef<HTMLDivElement>(null);
  useModalEscape(!inline && !isMobile, () => {
    if (!closeDisabled) onClose();
  });
  useFocusTrap(!inline && !isMobile, modalRef, initialFocusRef);

  useEffect(() => {
    if (!closeDisabled || inline || isMobile) return;
    const node = modalRef.current;
    if (!node) return;
    const active = document.activeElement as HTMLElement | null;
    if (!active || !node.contains(active) || active.matches(':disabled')) node.focus();
  }, [closeDisabled, inline, isMobile]);

  const body = (
    <>
      {description && <p className="dialog__description">{description}</p>}
      {children}
    </>
  );

  if (inline) {
    return (
      <section className="panel" role="region" aria-labelledby={titleId}>
        <header className="panel__header">
          <span className="modal__title" id={titleId}>
            {title}
          </span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close panel">
            <FiX aria-hidden="true" />
          </button>
        </header>
        <div className="panel__body dialog__body">{body}</div>
        {footer && <footer className="dialog__footer">{footer}</footer>}
      </section>
    );
  }

  if (isMobile) {
    return (
      <BottomSheet
        open
        title={title}
        onClose={onClose}
        footer={footer}
        closeDisabled={closeDisabled}
        initialFocusRef={initialFocusRef}
      >
        {body}
      </BottomSheet>
    );
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={() => {
        if (!closeDisabled) onClose();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className={`modal modal--dialog${wide ? ' modal--wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-busy={closeDisabled || undefined}
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal__header">
          <span className="modal__title" id={titleId}>
            {title}
          </span>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={closeDisabled}
            aria-label="Close dialog"
          >
            <FiX aria-hidden="true" />
          </button>
        </header>
        <div className="modal__body dialog__body">{body}</div>
        {footer && <footer className="dialog__footer">{footer}</footer>}
      </div>
    </div>
  );
}

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  busy?: boolean;
  danger?: boolean;
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
  busy = false,
  danger = true,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog
      title={title}
      closeDisabled={busy}
      initialFocusRef={cancelRef}
      onClose={() => {
        if (!busy) onClose();
      }}
      footer={
        <>
          <button ref={cancelRef} type="button" className="button" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button
            type="button"
            className={`button ${danger ? 'button--danger' : 'button--primary'}`}
            onClick={onConfirm}
            disabled={busy}
            aria-busy={busy || undefined}
          >
            {busy ? 'Working…' : confirmLabel}
          </button>
        </>
      }
    >
      <p className="dialog__description">{message}</p>
    </Dialog>
  );
}

interface ColorPickerProps {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
  label?: string;
}

export function ColorPicker({ colors, value, onChange, label = 'Colour' }: ColorPickerProps) {
  return (
    <fieldset className="color-picker">
      <legend className="field__label">{label}</legend>
      <div className="color-picker__grid">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            className="color-picker__swatch"
            style={{ background: color }}
            aria-label={`Use colour ${color}`}
            aria-pressed={value === color}
            onClick={() => onChange(color)}
          />
        ))}
      </div>
    </fieldset>
  );
}
