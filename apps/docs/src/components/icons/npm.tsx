export function NpmIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size * 1.5}
      height={size}
      viewBox="0 7 24 10"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M0 7.334v8h6.667v1.333H12v-1.333h12v-8zm6.667 6.666H5.333v-4H4v4H1.333V8.667h5.334zm4 1.334H9.333V8.667h5.334V14H12v1.334zm12-1.334h-1.334v-4H20v4h-1.333v-4h-1.334v4H16V8.667h6.667zM10.667 10H12v2.667h-1.333z" />
    </svg>
  );
}
