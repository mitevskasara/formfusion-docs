import React, {
    Dispatch,
    ReactNode,
    SetStateAction,
    useEffect,
    useState
} from 'react';
import { useRouter } from 'next/router';

import Header from '@/components/Header';
import LeftSidebar from '@/components/LeftSidebar';
import Footer from '@/components/LPFooter';
import VersionSwitcher from '@/components/VersionSwitcher';
import Link from '@/components/Link';
import Seo from '@/components/Seo';

import classes from './main.module.scss';
import Breadcrumbs from '../Breadcrumbs';

type Props = {
    children?: ReactNode;
    title: string;
    description: string;
    keywords?: string;
    sidebar?: boolean;
    version?: 'v1' | 'v2';
};

const MainLayout = ({
    children,
    title,
    description,
    keywords,
    sidebar = true,
    version = 'v2'
}: Props) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const path = useRouter().asPath.split(/[?#]/)[0];

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <div>
            <Seo
                title={title}
                description={description}
                keywords={keywords}
                path={path}
                type="article"
                noindex={version === 'v1'}
            />
            <Header open={isOpen} toggle={setIsOpen} showVersion compact />
            <Breadcrumbs right={<VersionSwitcher version={version} />} />
            <div className={classes.container}>
                {sidebar && (
                    <LeftSidebar
                        open={isOpen}
                        toggle={setIsOpen}
                        version={version}
                    />
                )}
                <main className={classes.main}>
                    {version === 'v1' && (
                        <div className={classes.legacyNotice}>
                            You&apos;re viewing legacy <strong>v1</strong> docs
                            for formfusion 1.x.{' '}
                            <Link href="/docs">Switch to the latest docs</Link>{' '}
                            for formfusion 2.0. Interactive examples on this
                            page run against the latest installed package, so
                            they may not perfectly reflect 1.x behavior.
                        </div>
                    )}
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default MainLayout;
