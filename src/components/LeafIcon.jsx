/** 空状态用的小叶子图标，春天气息 */
export default function LeafIcon({ className = '', size = 24 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 2C8 6 4 10 4 14c0 3 2.5 6 6 6 2.5 0 5-1.5 6.5-4C17 22 20 18 22 14c-2 2-5 4-8 4-2 0-4-1-5-2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(80, 140, 90, 0.35)"
      />
    </svg>
  )
}
