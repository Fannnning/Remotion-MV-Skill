import React from "react";

type CartoonLanternProps = {
  x: number;
  y: number;
  scale?: number;
  glow?: number;
};

/**
 * 与男孩参考图一致的粗描边卡通灯笼。
 * 局部坐标中，提手顶部位于 (0, 0)，灯笼在下方展开。
 */
export const CartoonLantern: React.FC<CartoonLanternProps> = ({
  x,
  y,
  scale = 1,
  glow = 0.5,
}) => {
  return (
    <g
      style={{ filter: "drop-shadow(3px 4px 0px #1b1717)" }}
      transform={`translate(${x} ${y}) scale(${scale})`}
    >
      <circle
        cx={0}
        cy={94}
        fill="#ffb84d"
        opacity={glow * 0.13}
        r={112}
      />
      <circle
        cx={0}
        cy={94}
        fill="#ffc861"
        opacity={glow * 0.18}
        r={78}
      />

      {/* 提手 */}
      <path
        d="M -25 9 C -25 -19 25 -19 25 9"
        fill="none"
        stroke="#1b1717"
        strokeLinecap="round"
        strokeWidth={8}
      />

      {/* 深蓝顶盖与底座 */}
      <path
        d="M -51 30 Q 0 11 51 30 L 46 49 Q 0 61 -46 49 Z"
        fill="#2b416b"
        stroke="#1b1717"
        strokeLinejoin="round"
        strokeWidth={7}
      />
      <path
        d="M -42 145 Q 0 162 42 145 L 35 166 Q 0 181 -35 166 Z"
        fill="#2b416b"
        stroke="#1b1717"
        strokeLinejoin="round"
        strokeWidth={7}
      />

      {/* 暖黄色灯身 */}
      <path
        d="M -42 47 Q -53 94 -38 145 Q 0 160 38 145 Q 53 94 42 47 Q 0 62 -42 47 Z"
        fill="#f7c85f"
        stroke="#1b1717"
        strokeLinejoin="round"
        strokeWidth={7}
      />
      <path
        d="M -29 58 Q -38 96 -28 133 Q -7 147 10 139 L 23 93 L 16 57 Z"
        fill="#ffe89b"
        opacity={0.55}
      />
      <path
        d="M -31 80 Q 0 92 31 80 M -30 118 Q 0 131 30 118"
        fill="none"
        stroke="#d7903f"
        strokeLinecap="round"
        strokeWidth={4}
      />

      {/* 与人物腮红呼应的小爱心 */}
      <path
        d="M 0 102 C -13 88 -30 103 -15 119 L 0 134 L 15 119 C 30 103 13 88 0 102 Z"
        fill="#f28470"
        stroke="#1b1717"
        strokeLinejoin="round"
        strokeWidth={4}
      />

      {/* 小流苏 */}
      <path
        d="M -13 168 L -20 198 M 0 173 L 0 203 M 13 168 L 20 198"
        fill="none"
        stroke="#f28470"
        strokeLinecap="round"
        strokeWidth={6}
      />
    </g>
  );
};
