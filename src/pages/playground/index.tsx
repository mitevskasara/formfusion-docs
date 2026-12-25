import { useEffect, useState } from 'react';
import Seo from '@/components/Seo';

import Header from '@/components/Header';
import LPFooter from '@/components/LPFooter';

import classes from './playground.module.scss';

const Playground = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <>
            <Seo
                title="FormFusion playground: try React form validation online"
                description="Edit a live FormFusion form in your browser: change validation rules, masks and messages and see the result instantly, no setup needed."
                path="/playground"
            />
            <Header open={isOpen} toggle={setIsOpen} />
            <main>
                <h1 className="visually-hidden">FormFusion playground</h1>
                <iframe
                    title="FormFusion playground"
                    src="https://stackblitz.com/edit/vitejs-vite-2kwujk?embed=1&corp=1&file=src%2Fpages%2FContactUs%2Findex.tsx&theme=light"
                    allow="cross-origin-isolated"
                    className={classes.container}></iframe>
            </main>
            <div className={classes.section__footer}>
                <LPFooter />
            </div>
        </>
    );
};

export async function getStaticProps() {
    return {
        props: {}
    };
}

export default Playground;
