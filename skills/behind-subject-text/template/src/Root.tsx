import React from 'react';
import {Composition} from 'remotion';
import {BehindTitle} from './BehindTitle';
import cfg from './config.json';
export const RemotionRoot: React.FC = () => (
  <Composition id="BehindTitle" component={BehindTitle} durationInFrames={cfg.frames} fps={cfg.fps} width={cfg.width} height={cfg.height} />
);
