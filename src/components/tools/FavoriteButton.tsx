import { Heart } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";

interface FavoriteButtonProps {
  toolId: string;
  withLabel?: boolean;
  className?: string;
}

export function FavoriteButton({ toolId, withLabel = false, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, notify } = useApp();
  const active = isFavorite(toolId);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      title={active ? "Remove from favorites" : "Add to favorites"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const added = toggleFavorite(toolId);
        notify(added ? "Added to your favorites" : "Removed from favorites", added ? "success" : "info");
      }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border font-semibold transition-all duration-200 focus-ring active:scale-90",
        withLabel ? "h-10 px-4 text-[13px]" : "h-9 w-9",
        active
          ? "border-rose-500/30 bg-rose-500/12 text-rose-500 dark:text-rose-400"
          : "border-line bg-surface/80 text-faint backdrop-blur-sm hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-500 dark:hover:text-rose-400",
        className,
      )}
    >
      <Heart
        size={withLabel ? 15 : 16}
        strokeWidth={2.2}
        className={cn(active && "animate-pop fill-current")}
      />
      {withLabel ? (active ? "Favorited" : "Add to Favorites") : null}
    </button>
  );
}
