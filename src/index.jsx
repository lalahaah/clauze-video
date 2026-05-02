import { Composition, registerRoot } from "remotion";
import { ClauzeAd } from "./ClauzeAd";
import { ClauzeAdEn } from "./ClauzeAdEn";

const RemotionRoot = () => {
  return (
    <>
      {/* 한국어 세로형 (틱톡/인스타 릴스) */}
      <Composition
        id="ClauzeAd-Vertical-KO"
        component={ClauzeAd}
        durationInFrames={30 * 30}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* 영어 세로형 (틱톡/인스타 릴스) */}
      <Composition
        id="ClauzeAd-Vertical-EN"
        component={ClauzeAdEn}
        durationInFrames={30 * 30}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* 가로형 (유튜브/트위터) */}
      <Composition
        id="ClauzeAd-Horizontal"
        component={ClauzeAd}
        durationInFrames={30 * 30}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
