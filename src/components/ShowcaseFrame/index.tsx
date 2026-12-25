import { ReactNode } from 'react';

import classes from './showcaseFrame.module.scss';

interface ShowcaseFrameProps {
    children: ReactNode;
}

const ShowcaseFrame = ({ children }: ShowcaseFrameProps) => (
    <div className={classes.frame}>{children}</div>
);

export default ShowcaseFrame;
