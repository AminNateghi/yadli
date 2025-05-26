import { PropsWithChildren } from 'react';

const View: React.FC<PropsWithChildren> = ({ children }) => <div style={{ margin: 16, background: 'red' }}>{children}</div>;

export default View;
