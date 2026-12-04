import React from 'react';
import { Sequence } from 'remotion';
import { ProotCodePromo } from '../ProotCodePromo';

export type ScenePreviewSliceProps = {
  readonly startFrame: number;
};

export const ScenePreviewSlice: React.FC<ScenePreviewSliceProps> = ({
  startFrame,
}) => {
  return (
    <Sequence from={-startFrame} showInTimeline={false}>
      <ProotCodePromo />
    </Sequence>
  );
};
