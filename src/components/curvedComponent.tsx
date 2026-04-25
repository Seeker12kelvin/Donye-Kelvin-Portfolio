import { JSX } from 'react';
import ReactCurvedText from 'react-curved-text';

type Props = {letters: string}

const CurvedTextComponent = ({letters}: Props): JSX.Element => (
  <div style={{ borderRadius: '50%', overflow: 'hidden', width: '200px', height: '200px', position: 'relative' }}>
    {/* Other content */}
    <ReactCurvedText
      width={200}
      height={200}
      cx={100}
      cy={100}
      rx={80} // Horizontal radius of the curve
      ry={80} // Vertical radius of the curve
      startOffset={50} // Adjust starting position
      text={letters}
      textProps={{ style: { fontSize: 24, fill: 'white' } }}
      textPathProps={{ fill: 'white' }}
    />
  </div>
);

export default CurvedTextComponent