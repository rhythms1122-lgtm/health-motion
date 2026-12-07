import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const WARM_BEIGE = '#EFE7DC';
const DARK_BROWN = '#362B22';
const ORANGE = '#F5A623';
const WHITE = '#FFFFFF';

const FontFace = () => (
  <style>{`
    @font-face {
      font-family: 'GangwonEduPower';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2201-2@1.0/GangwonEduPowerExtraBold.woff') format('woff');
      font-weight: normal;
      font-style: normal;
    }
    * {
      font-family: 'GangwonEduPower', sans-serif;
    }
  `}</style>
);

const TreeItem: React.FC<{
  label: string;
  delay: number;
  indent: number;
  isFirst?: boolean;
}> = ({ label, delay, indent, isFirst }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  const lineSpr = spring({
    frame: frame - (delay - 15),
    fps,
    config: { damping: 12 },
  });

  const ITEM_HEIGHT = 140;
  const CONNECTOR_X = -40; // Indent start relative to item content

  return (
    <div style={{ 
      position: 'relative', 
      marginLeft: indent, 
      height: ITEM_HEIGHT,
      display: 'flex',
      alignItems: 'center',
      opacity: spr,
      transform: `translateX(${interpolate(spr, [0, 1], [30, 0])}px)`
    }}>
      {/* Connector (└ shape) */}
      {!isFirst && (
        <>
          {/* Vertical line from previous item bottom to current level */}
          <div style={{
            position: 'absolute',
            left: CONNECTOR_X,
            top: -ITEM_HEIGHT / 2,
            width: 6,
            height: (ITEM_HEIGHT / 2 + 3) * lineSpr,
            backgroundColor: DARK_BROWN,
          }} />
          {/* Horizontal line to marker */}
          <div style={{
            position: 'absolute',
            left: CONNECTOR_X,
            top: 0,
            width: Math.abs(CONNECTOR_X) * lineSpr,
            height: 6,
            backgroundColor: DARK_BROWN,
          }} />
        </>
      )}

      {/* Marker and Text Wrapper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {/* Orange Marker */}
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          backgroundColor: ORANGE,
          transform: `scale(${spr})`,
          flexShrink: 0,
          zIndex: 1
        }} />
        
        {/* Label */}
        <div style={{
          fontSize: 64,
          color: DARK_BROWN,
          whiteSpace: 'nowrap',
          fontWeight: 'bold'
        }}>
          {label}
        </div>
      </div>
    </div>
  );
};

export const TestVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 20, durationInFrames - 20, durationInFrames],
    [0, 1, 1, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: WARM_BEIGE, opacity }}>
      <FontFace />
      
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: 80,
        left: 100,
        fontSize: 84,
        color: DARK_BROWN,
      }}>
        생체 시계: 간 해독 (01:00 - 03:00)
      </div>

      {/* Cascading Tree Structure Container */}
      <div style={{ 
        position: 'absolute',
        top: 250,
        left: 150,
        display: 'flex',
        flexDirection: 'column'
      }}>
        <TreeItem label="새벽 1시 - 3시" indent={0} delay={30} isFirst />
        <TreeItem label="간(Liver)의 해독 작용 활성화" indent={80} delay={70} />
        <TreeItem label="혈액 정화 및 노폐물 배출" indent={160} delay={110} />
        <TreeItem label="깊은 숙면을 통한 회복" indent={240} delay={150} />
      </div>

      {/* Subtitles (Fixed at bottom center) */}
      <div style={{
        position: 'absolute',
        bottom: 60,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10
      }}>
        <div style={{
          fontSize: 72,
          color: WHITE,
          WebkitTextStroke: '4px #000000',
          fontWeight: 'bold',
          textAlign: 'center',
          padding: '0 40px',
        }}>
          {frame < 150 && "새벽 1시부터 3시는 간이 해독하는 시간입니다."}
          {frame >= 150 && frame < 300 && "이 시간에는 깊은 잠을 자는 것이 중요합니다."}
          {frame >= 300 && "생체 시계 규칙에 맞춰 편안한 휴식을 취하세요."}
        </div>
      </div>
    </AbsoluteFill>
  );
};
