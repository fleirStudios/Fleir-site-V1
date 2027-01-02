import { LoopVideo } from "./loop-video";

export function MorphDevice() {
  return (
    <div className="cinema-frame" aria-hidden="true">
      <div className="cinema-foot" />
      <div className="cinema-base" />
      <div className="cinema-glass">
        <LoopVideo />
        <div className="cinema-shade" />
        <div className="cinema-lens" />
      </div>
    </div>
  );
}
