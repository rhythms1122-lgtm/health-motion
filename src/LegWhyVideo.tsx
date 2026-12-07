import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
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
  isVisible: boolean;
}> = ({ label, delay, indent, isFirst, isVisible }) => {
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

  if (!isVisible) return null;

  const ITEM_HEIGHT = 120;
  const CONNECTOR_X = -40;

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
      {!isFirst && (
        <>
          <div style={{
            position: 'absolute',
            left: CONNECTOR_X,
            top: -ITEM_HEIGHT / 2,
            width: 6,
            height: (ITEM_HEIGHT / 2 + 3) * lineSpr,
            backgroundColor: DARK_BROWN,
          }} />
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

      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          backgroundColor: ORANGE,
          transform: `scale(${spr})`,
          flexShrink: 0,
          zIndex: 1
        }} />
        <div style={{
          fontSize: 54,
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

// SRT 파서 구현 (직접 구현하여 외부 의존성 문제 회피)
const parseSRT = (data: string) => {
  const segments = data.split(/\n\s*\n/);
  return segments.map(segment => {
    const lines = segment.split('\n');
    if (lines.length < 3) return null;
    const times = lines[1].split(' --> ');
    if (times.length < 2) return null;
    
    const parseTime = (timeStr: string) => {
      const [hms, ms] = timeStr.split(',');
      const [h, m, s] = hms.split(':').map(Number);
      return (h * 3600 + m * 60 + s) * 1000 + Number(ms);
    };

    return {
      start: parseTime(times[0]),
      end: parseTime(times[1]),
      text: lines.slice(2).join(' ').trim()
    };
  }).filter(Boolean) as { start: number, end: number, text: string }[];
};

// SRT 원본 데이터 (public/legwhy.srt 내용 중 주요 부분만 포함)
const SRT_RAW = `1
00:00:00,000 --> 00:00:01,980
다리부터 약해지기 시작하는 분,

2
00:00:01,980 --> 00:00:04,720
집안에서 이 자리만 바꿔보세요

3
00:00:04,720 --> 00:00:06,930
답부터 말씀드리겠습니다

4
00:00:06,930 --> 00:00:09,630
나이가 들면 다리가 먼저 약해지는 건

5
00:00:09,630 --> 00:00:11,450
순간적으로 힘을 내는 빠른 근육이 먼저 줄어들기 때문입니다

6
00:00:11,450 --> 00:00:17,660
이 근육은 걷기만 할 때는 잠들어 있다가, 벌떡 일어서거나

7
00:00:17,660 --> 00:00:21,560
계단을 오를 때 깨어납니다

11
00:00:33,440 --> 00:00:36,230
먼저 원리를 간단히 알고 가겠습니다

13
00:00:39,640 --> 00:00:42,100
근육에는 두 종류가 있습니다

14
00:00:42,100 --> 00:00:45,470
마라톤 선수 같은 느린 근육은 오래 걷고

16
00:00:47,810 --> 00:00:50,090
100미터 선수 같은 빠른 근육은

17
00:00:50,090 --> 00:00:52,410
의자에서 벌떡 일어설 때 작동합니다

52
00:02:21,890 --> 00:02:23,680
그럼 집안 곳곳에 다리가

53
00:02:23,680 --> 00:02:27,170
힘을 쓸 자리를 다시 만들어 보겠습니다

54
00:02:27,170 --> 00:02:29,760
첫 번째 자리 텔레비전 리모컨

55
00:02:29,760 --> 00:02:32,540
리모컨을 소파 옆에 두지 말고 선반에 두십시오

73
00:03:13,400 --> 00:03:16,040
두 번째 자리의 식탁 의자입니다

74
00:03:16,040 --> 00:03:18,200
팔걸이가 없는 의자에 앉으십시오

84
00:03:39,170 --> 00:03:41,300
세 번째 자리 엘리베이터

85
00:04:02,710 --> 00:04:04,440
네 번째 자리 싱크대 앞

110
00:04:40,900 --> 00:04:42,570
다섯 번째 자리, 식탁 위 계란 바구니

166
00:06:55,020 --> 00:06:58,040
오늘도 끝까지 함께해 주셔서 감사합니다`;

const TREE_DATA = [
  { label: "다리가 약해지는 이유", startFrame: 120, indent: 0 },
  { label: "빠른 근육의 감소", startFrame: 280, indent: 80 },
  { label: "순발력 저하", startFrame: 450, indent: 160 },
  { label: "집안의 5가지 자리 바꾸기", startFrame: 7100, indent: 0 },
  { label: "1. 리모컨: 소파 → TV 옆", startFrame: 8100, indent: 80 },
  { label: "2. 식탁 의자: 팔걸이 제거", startFrame: 9400, indent: 80 },
  { label: "3. 엘리베이터: 한 층 미리 내리기", startFrame: 10300, indent: 80 },
  { label: "4. 싱크대: 뒤꿈치 들기 스티커", startFrame: 11000, indent: 80 },
  { label: "5. 식탁: 계란 바구니 비치", startFrame: 11600, indent: 80 },
];

export const LegWhyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const captions = useMemo(() => parseSRT(SRT_RAW), []);
  
  const currentCaption = captions.find(c => {
    const startFrame = (c.start / 1000) * fps;
    const endFrame = (c.end / 1000) * fps;
    return frame >= startFrame && frame <= endFrame;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: WARM_BEIGE }}>
      <FontFace />
      <Audio src={staticFile("legwhy.mp3")} />
      
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: 80,
        left: 100,
        fontSize: 84,
        color: DARK_BROWN,
        opacity: interpolate(frame, [0, 30], [0, 1])
      }}>
        다리 근육을 지키는 집안의 5개 자리
      </div>

      {/* Cascading Tree Structure */}
      <div style={{ 
        position: 'absolute',
        top: 250,
        left: 150,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {TREE_DATA.map((item, index) => {
          const isVisible = frame >= item.startFrame;
          // 특정 시점 이후에 트리를 초기화하거나 변경하고 싶다면 여기서 필터링
          // 여기서는 7100프레임(본론 시작) 전후로 구분하여 표시
          const showInSequence = (item.startFrame < 7100 && frame < 7000) || (item.startFrame >= 7100 && frame >= 7000);
          
          if (!showInSequence) return null;

          return (
            <TreeItem 
              key={index}
              label={item.label}
              indent={item.indent}
              delay={item.startFrame}
              isFirst={item.indent === 0}
              isVisible={isVisible}
            />
          );
        })}
      </div>

      {/* Subtitles Overlay */}
      <div style={{
        position: 'absolute',
        bottom: 60,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 10
      }}>
        <div style={{
          fontSize: 72,
          color: WHITE,
          WebkitTextStroke: '4px #000000',
          fontWeight: 'bold',
          textAlign: 'center',
          padding: '0 40px',
          maxWidth: '80%',
          lineHeight: 1.2,
          minHeight: '2em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
           {currentCaption?.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
