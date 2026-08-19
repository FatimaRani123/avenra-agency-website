import type { PostCoverTheme } from "@/types/post";
import { POST_COVER_THEME_META } from "@/types/post";

type PostArtProps = {
  theme: PostCoverTheme;
  number?: number;
};

export function PostArt({ theme, number }: PostArtProps) {
  const meta = POST_COVER_THEME_META[theme];

  return (
    <div aria-hidden="true" className={`post-art post-art-cms post-${meta.tone}`}>
      <span>{number ? String(number).padStart(2, "0") : "AV"}</span>
      <i />
    </div>
  );
}
