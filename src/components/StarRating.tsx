interface StarRatingProps {
  rating: number; // sur 5
  size?: string;
  showNumber?: boolean;
}

export default function StarRating({
  rating,
  size = "h-4 w-4",
  showNumber = true,
}: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`${size} ${i < Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`}
            fill="currentColor"
          >
            <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
          </svg>
        ))}
      </div>
      {showNumber && (
        <span className="text-xs font-semibold text-gray-500">({rating.toFixed(1)})</span>
      )}
    </div>
  );
}
