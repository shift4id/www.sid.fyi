/** `local-time` fills in the time; the placeholder holds its width. */
export const LocalTime = () => (
  <local-time class="text-muted">
    (where it’s{" "}
    <time class="tabular-nums">
      <span aria-hidden="true" class="invisible">
        0:00 pm
      </span>
    </time>
    )
  </local-time>
);
