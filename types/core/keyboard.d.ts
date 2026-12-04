import type { ShortcutOptions } from '../index';
export interface ParsedShortcut { key: string; modifiers: Set<string>; }
export function normalizeShortcutKey(value: string): string;
export function parseShortcut(value: string): ParsedShortcut | null;
export function matchesShortcut(event: KeyboardEvent, shortcut: string | ParsedShortcut, options?: ShortcutOptions): boolean;
export function formatShortcutParts(value: string, options?: ShortcutOptions): string[];
export function formatShortcut(value: string, options?: ShortcutOptions): string;
export function bindShortcut(target: EventTarget, shortcut: string, callback: (event: KeyboardEvent) => void, options?: ShortcutOptions): () => void;
