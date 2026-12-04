/**
 * ErrorState — the one layout for anything the viewer can't show (#669): a link
 * to something gone or unknown, a checkout that can't be served, a failed read.
 *
 * Every error says the same four things, in this order: what happened (the
 * title and the lead, in plain words), what the person can do (`children`: one
 * more line of advice), a way back that works without the back button
 * (`actions`: buttons), and the id or URL that was asked for (`asked`:
 * selectable and copyable, so it can be reported or looked up).
 *
 * `variant="page"` fills the window (route-level errors, over the shell's
 * dark background); `variant="region"` fills a canvas (the canvas's own tokens).
 * It is a `role="alert"` region: an error the person didn't cause by typing.
 */

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@tinkermonkey/heimdall-ui';

export interface ErrorAsked {
  /** What it is ("Changeset id", "Address"). */
  label: string;
  value: string;
}

export function ErrorState({
  title,
  lead,
  children,
  asked,
  actions,
  variant = 'region',
  'data-testid': testId,
}: {
  /** What happened, in a few words. */
  title: string;
  /** What happened, in a sentence or two of plain words. */
  lead: ReactNode;
  /** What the person can do about it. */
  children?: ReactNode;
  /** The id or address asked for. */
  asked?: ErrorAsked | undefined;
  /** The way back, and other next steps: Buttons. */
  actions?: ReactNode;
  variant?: 'page' | 'region';
  'data-testid'?: string;
}) {
  const page = variant === 'page';
  const Tag = page ? 'main' : 'div';
  const Heading = page ? 'h1' : 'h2';
  // Heimdall's Buttons are made for a canvas surface, so a page's message sits on a canvas card over the shell.
  const fg1 = '--canvas-fg-1';
  const fg2 = '--canvas-fg-2';
  const fg3 = '--canvas-fg-3';
  return (
    <Tag
      role="alert"
      data-testid={testId}
      style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: page ? 'flex-start' : 'center',
        padding: page ? '64px 24px' : 24,
        boxSizing: 'border-box',
        ...(page ? { minHeight: '100vh', background: 'rgb(var(--shell-bg))' } : {}),
        color: `rgb(var(${fg1}))`,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 560,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          ...(page
            ? {
                padding: 24,
                borderRadius: 'var(--radius-lg)',
                background: 'rgb(var(--canvas-bg))',
                alignSelf: 'flex-start',
              }
            : {}),
        }}
      >
        <Heading style={{ margin: 0, fontSize: 18, fontWeight: 600, color: `rgb(var(${fg1}))` }}>{title}</Heading>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: `rgb(var(${fg2}))` }}>{lead}</p>
        {children && <div style={{ fontSize: 13, lineHeight: 1.5, color: `rgb(var(${fg2}))` }}>{children}</div>}
        {asked && <Asked asked={asked} fg={fg1} muted={fg3} />}
        {actions && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{actions}</div>}
      </div>
    </Tag>
  );
}

/** The id asked for, in a code box with a Copy button (and a polite status after it). */
function Asked({ asked, fg, muted }: { asked: ErrorAsked; fg: string; muted: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(asked.value).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }} data-testid="error-asked">
      <span style={{ fontSize: 11, letterSpacing: '0.04em', textTransform: 'uppercase', color: `rgb(var(${muted}))` }}>
        {asked.label}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <code
          data-testid="error-asked-value"
          style={{
            flex: 1,
            minWidth: 0,
            overflowWrap: 'anywhere',
            userSelect: 'all',
            color: `rgb(var(${fg}))`,
            fontSize: 12,
            fontFamily: "'JetBrains Mono',monospace",
          }}
        >
          {asked.value}
        </code>
        <Button variant="secondary" size="sm" onClick={copy} data-testid="error-asked-copy">
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <span role="status" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
        {copied ? `${asked.label} copied` : ''}
      </span>
    </div>
  );
}

export default ErrorState;
