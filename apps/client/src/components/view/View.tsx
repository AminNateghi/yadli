import { PropsWithChildren } from 'react';

const View: React.FC<PropsWithChildren> = ({ children }) => (
  <div  className='amin' style={{ maxWidth: '512px', margin: '0 auto', boxSizing: 'border-box', height: '100dvh', display: 'flex', alignItems: 'center', flexDirection: 'column', width: '100%' }}>{children}</div>
);

export default View;
