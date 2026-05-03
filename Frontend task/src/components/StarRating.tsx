import { useId } from "react";

interface StarRatingProps {
  rating: number; // any value in [0, 5], e.g. 3.7
  max?: number;
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(max, rating));

  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.max(0, Math.min(1, clamped - i));
        return <Star key={i} fill={fill} />;
      })}
    </span>
  );
}

const STAR_PATH =
  "M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L5.82 21.02 L7 14.14 L2 9.27 L8.91 8.26 Z";

function Star({ fill }: { fill: number }) {
  const id = useId();
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" style={{ display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset={`${fill * 100}%`} stopColor="#fbbf24" />
          <stop offset={`${fill * 100}%`} stopColor="#d1d5db" />
        </linearGradient>
      </defs>
      <path d={STAR_PATH} fill={`url(#${id})`} />
    </svg>
  );
}
