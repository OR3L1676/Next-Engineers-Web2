import video from "../../assets/optimized/teaser-720p.mp4";
import poster from "../../assets/optimized/teaser-poster.webp";
import { playOnFirstClick } from "../../components/playOnFirstClick";

// Click-to-play: nothing but the small poster is downloaded until the visitor presses play.
const FranchiseeOpeningVideo = () => {
  return (
    <video
      src={video}
      poster={poster}
      preload="none"
      controls
      playsInline
      onClick={playOnFirstClick}
      title="intro"
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
};

export default FranchiseeOpeningVideo;
