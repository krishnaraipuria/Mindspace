export default function CreateRoomForm({ busy, waitingForServer }) {
  return (
    <>
      <p className="text-sm leading-relaxed text-muted">
        You become the host. Share the room ID and anyone can draw with you.
      </p>
      {busy && (
        <p role="status" aria-live="polite" className="text-sm text-muted">
          {waitingForServer
            ? 'The server is waking up. This can take up to a minute; please wait and your room will be created automatically.'
            : 'The server is ready. Creating your room…'}
        </p>
      )}
      <button type="submit" disabled={busy} className="h-11 w-full rounded-xl bg-primary font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {busy ? (waitingForServer ? 'Waiting for server…' : 'Creating room…') : 'Create room'}
      </button>
    </>
  )
}
