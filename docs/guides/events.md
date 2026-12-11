# Event contracts

Omorphia components use DOM `CustomEvent` instances. The shared `emit()` helper defaults to `bubbles: true`, `composed: true`, and `cancelable: false`. A component may override those flags when an event should remain local or when an action is intentionally vetoable. Do not assume that every event has identical detail fields: the component source and component reference define each payload.

## Live edits and committed values

For text-like controls, `ui-input` is the live-edit event. It fires as the user changes the draft value. `ui-change` is the commit event, generally emitted on the native `change`/blur boundary or at the end of a widget interaction. A consumer that needs to validate or preview a value while it is being edited should listen to `ui-input`; a consumer that persists or submits a completed edit should listen to `ui-change`.

| Component interaction | `ui-input` | `ui-change` |
|---|---|---|
| Text fields and textarea | On each input edit | On native change/commit |
| Authentication email and username | On each edit, with `{ value, valid }`, including empty/invalid drafts | On blur or native change, with `{ value }` |
| Segmented OTP input | On each digit edit, with `{ value }` | When all configured digits are present; completed paste/programmatic notify also commits |
| Rich-text editor | On each content edit, with sanitized `{ value }` | On blur, with the committed sanitized value |
| Color picker | During pointer/alpha-slider edits | Once at pointer end, alpha change, keyboard action, preset choice, or programmatic committed `setColor()` |
| Split panel | During pointer resizing | Once when the resize is committed |
| Checkbox, radio, switch, select, date choice, file selection | On the selected value | At the same time, because the discrete action is already committed |

Some APIs deliberately dispatch both events from an explicit programmatic setter with a `notify` option. See that component's reference for its exact notification behavior.

## Security-sensitive events

The following events intentionally do not bubble or cross shadow boundaries, and their details omit the underlying secret or response payload:

- `ui-oauth-code`: `{ provider }` only. The authorization code and PKCE verifier are not event details.
- `ui-oauth-success`: `{ provider }` only. The backend session response is not an event detail.
- `ui-oauth-error`: `{ provider, error }`, where `error` is a message string, not the original `Error` object.
- `ui-auth-success`: `{ challengeId }` only. The submitted OTP and backend response are not event details.
- `ui-copy`: empty detail. The copied text is never included in the event.

These events are dispatched on the originating component so its owner can observe the action without exposing the event to document-level delegated listeners. Related status/error events that do not carry secrets retain the shared bubbling default; check their component reference.

## Cancelable pre-action events

Events such as `ui-before-close` and `ui-before-next` are explicitly cancelable. Call `event.preventDefault()` synchronously from the listener to veto the action. Ordinary notification events are not cancelable.

## Practical pattern

```js
field.addEventListener('ui-input', (event) => {
  preview(event.detail.value);
  showValidity(event.detail.valid);
});

field.addEventListener('ui-change', (event) => {
  save(event.detail.value);
});
```

Treat event details as data, not as a way to recover credentials or session tokens. Authentication and recovery decisions must still be enforced by the backend.
