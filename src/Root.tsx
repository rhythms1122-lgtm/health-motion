import { Composition } from "remotion";
import { LegWhyVideo } from "./LegWhyVideo";
import { TestVideo } from "./TestVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LegWhy"
        component={LegWhyVideo}
        durationInFrames={12540} // 6:58 = 418 seconds * 30 fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TestVideo"
        component={TestVideo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
