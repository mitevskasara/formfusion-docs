import { Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import { useRouter } from 'next/router';

import HamburgerMenu from '@/components/HamburgerMenu';
import Link from '@/components/Link';

import classes from './header.module.scss';

interface HeaderProps {
    theme: string;
    setTheme: Dispatch<SetStateAction<string>>;
    open?: boolean;
    toggle?: Dispatch<SetStateAction<boolean>>;
    showMenu?: boolean;
    showVersion?: boolean;
    compact?: boolean;
}

const noop = () => {};

const Header = ({
    open = false,
    toggle = noop,
    showMenu = true,
    showVersion = false,
    compact = false
}: HeaderProps) => {
    const { asPath } = useRouter();
    const isActive = (url: string) => asPath.startsWith(url);

    return (
        <header
            className={`${classes.header} ${
                compact ? classes.header_compact : ''
            }`}>
            <div className={classes.header__inner}>
                <div className={classes.header__inner__left}>
                    <NextLink href="/" title="Go to Landing page">
                        <span className={classes.header__inner__left__logo}>
                            {`<formfusion>`}
                            {showVersion && (
                                <>
                                    &nbsp;
                                    <span
                                        className={
                                            classes
                                                .header__inner__left__logo__version
                                        }>
                                        <Image
                                            alt="NPM Version"
                                            src="https://img.shields.io/npm/v/formfusion?style=social"
                                            width={100}
                                            height={20}
                                            unoptimized
                                        />
                                    </span>
                                </>
                            )}
                        </span>
                    </NextLink>
                </div>
                <div className={classes.header__inner__right}>
                    <nav className={classes.header__inner__right__nav}>
                        <Link
                            href="/docs"
                            className={`${classes.header__inner__right__nav__link} ${
                                isActive('/docs')
                                    ? classes.header__inner__right__nav__link_active
                                    : ''
                            }`}
                            title="Documentation">
                            Learn
                        </Link>
                        <Link
                            href="/playground"
                            className={`${classes.header__inner__right__nav__link} ${
                                isActive('/playground')
                                    ? classes.header__inner__right__nav__link_active
                                    : ''
                            }`}
                            title="Playground">
                            Playground
                        </Link>
                    </nav>
                    <Link
                        href="https://github.com/corelabui"
                        rel="nofollow"
                        target="_blank"
                        icon="github"
                        className={classes.header__inner__right__icon_github}
                        title="Github"
                    />
                    {showMenu && (
                        <div className={classes.header__inner__right__menuIcon}>
                            <HamburgerMenu open={open} setIsOpen={toggle} />
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
