import { Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import { useRouter } from 'next/router';

import HamburgerMenu from '@/components/HamburgerMenu';
import Link from '@/components/Link';
import { useTheme } from '@/core/ThemeContext';

import classes from './header.module.scss';

interface HeaderProps {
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
    const { theme, toggleTheme } = useTheme();
    const isActive = (url: string) => asPath.startsWith(url);
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    return (
        <header
            className={`${classes.header} ${
                compact ? classes.header_compact : ''
            }`}>
            <div className={classes.header__inner}>
                <div className={classes.header__inner__left}>
                    <NextLink href="/" title="Go to Landing page">
                        <span
                            aria-hidden="true"
                            className={`${classes.header__inner__left__logoMobile} icon-formfusion-circle`}
                        />
                        <span className={classes.header__inner__left__logo}>
                            <span
                                className={
                                    classes.header__inner__left__logo__bracket
                                }>
                                &lt;
                            </span>
                            formfusion
                            <span
                                className={
                                    classes.header__inner__left__logo__bracket
                                }>
                                &gt;
                            </span>
                            {showVersion && (
                                <>
                                    &nbsp;
                                    <span
                                        className={
                                            classes.header__inner__left__logo__version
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
                            className={`${
                                classes.header__inner__right__nav__link
                            } ${
                                isActive('/docs')
                                    ? classes.header__inner__right__nav__link_active
                                    : ''
                            }`}
                            title="Documentation">
                            Learn
                        </Link>
                        <Link
                            href="/playground"
                            className={`${
                                classes.header__inner__right__nav__link
                            } ${
                                isActive('/playground')
                                    ? classes.header__inner__right__nav__link_active
                                    : ''
                            }`}
                            title="Playground">
                            Playground
                        </Link>
                    </nav>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${nextTheme} theme`}
                        title={`Switch to ${nextTheme} theme`}
                        className={classes.header__inner__right__themeToggle}>
                        <span
                            className={`icon-${
                                theme === 'dark' ? 'light' : 'dark'
                            }`}
                            aria-hidden
                        />
                    </button>
                    <Link
                        href="https://github.com/mitevskasara/formfusion"
                        rel="nofollow noopener noreferrer"
                        target="_blank"
                        icon="github"
                        className={classes.header__inner__right__icon_github}
                        title="FormFusion on GitHub"
                        aria-label="FormFusion on GitHub (opens in a new tab)"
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
