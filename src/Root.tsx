import {Composition} from 'remotion';
import {CustomAnimationsShowcase} from './Composition';
import {z} from 'zod';

const compositionSchema = z.object({
  backgroundColor: z.string(),
  swipeColor: z.string(),
  textColor: z.string(),
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CustomAnimationsShowcase"
        component={CustomAnimationsShowcase}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          backgroundColor: '#E63946',
          swipeColor: '#000000',
          textColor: '#FFFFFF',
        }}
        schema={compositionSchema}
        calculateMetadata={({props}) => {
          return {
            props,
          };
        }}
      />
    </>
  );
};
