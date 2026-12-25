import { useState } from 'react';
import Seo from '@/components/Seo';
import Image from 'next/image';
import Button from '@/components/Button';
import Typography from '@/components/Typography';

import Code from '@/components/Code';

import { LP_EXAMPLE } from '@/constants/examples';

import classes from './main.module.scss';
import META_DATA, { SITE_URL } from '@/constants/metaData';
import Header from '@/components/Header';
import LPFooter from '@/components/LPFooter';
import LPFormExample from '@/components/LPFormExample';
import ROUTES from '@/constants/routes';
import Link from 'next/link';

const MainPage = () => {
    const [view, setView] = useState('demo');

    const goTo = (link: string) => window?.open(link, '_self');

    return (
        <>
            <Seo
                title="FormFusion: React forms with native validation and masks"
                description={META_DATA.description}
                path="/"
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'SoftwareSourceCode',
                    name: 'FormFusion',
                    description: META_DATA.description,
                    codeRepository:
                        'https://github.com/mitevskasara/formfusion',
                    programmingLanguage: ['TypeScript', 'JavaScript'],
                    runtimePlatform: 'React',
                    license: 'https://opensource.org/licenses/MIT',
                    url: SITE_URL
                }}
            />
            <div className={classes.page}>
                <Header showMenu={false} />
                <main>
                    <section className={classes.hero}>
                        <div
                            className={`${classes.section__inner} ${classes.hero__inner}`}>
                            <div className={classes.hero__inner__left}>
                                <Link
                                    href="https://www.npmjs.com/package/formfusion"
                                    target="_blank"
                                    className={`${classes.hero__inner__left__version}`}>
                                    <Image
                                        alt="NPM Version"
                                        src="https://img.shields.io/npm/v/formfusion?style=social"
                                        width={100}
                                        height={20}
                                        priority
                                        unoptimized
                                    />
                                </Link>
                                <Typography
                                    variant="heading1"
                                    htmlElement="h1"
                                    align="center">
                                    Build forms the&nbsp;
                                    <span className={classes.gradientText}>
                                        right way.&nbsp;
                                    </span>
                                </Typography>
                                <Typography
                                    variant="subtitle1"
                                    htmlElement="h2"
                                    align="center">
                                    Lightweight library for building forms in
                                    React
                                    <br />
                                    that offers built-in validation, input
                                    masking, error handling & more.
                                </Typography>
                                <div className={classes.hero__inner__action}>
                                    {/* <div
                                className={classes.hero__inner__action__code}
                                title="Copy"
                                onClick={onClick}
                                role="button">
                                <span
                                    className={
                                        classes.hero__inner__action__code__tooltip
                                    }>
                                    {title}
                                </span>
                                <code
                                    className={
                                        classes.hero__inner__action__code__inner
                                    }>
                                    <span
                                        className="icon-copy"
                                        style={{ cursor: 'pointer' }}
                                    />
                                    &nbsp;&nbsp;
                                    <span>npm i&nbsp;</span>formfusion
                                </code>
                            </div> */}
                                    <Button onClick={() => goTo('/docs')}>
                                        Get started
                                    </Button>
                                </div>
                            </div>
                            <div className={classes.hero__inner__right}>
                                <div
                                    className={`${
                                        classes.hero__inner__right__editor
                                    } ${
                                        view === 'code'
                                            ? classes.hero__inner__right__editor_front
                                            : ''
                                    }`}
                                    role="button"
                                    tabIndex={view === 'code' ? -1 : 0}
                                    aria-label="Show code example"
                                    onClick={() => setView('code')}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ')
                                            setView('code');
                                    }}>
                                    <div
                                        className={
                                            classes.hero__inner__right__editor__toolbar
                                        }>
                                        <div
                                            className={
                                                classes.hero__inner__right__editor__toolbar__actions
                                            }>
                                            <span />
                                            <span />
                                            <span />
                                        </div>
                                        <div
                                            className={
                                                classes.hero__inner__right__editor__toolbar__middle
                                            }>
                                            <span>code</span>
                                        </div>
                                        <div />
                                    </div>
                                    <Code
                                        language="javascript"
                                        canCopy={false}
                                        className={
                                            classes.hero__inner__right__editor__code
                                        }>
                                        {LP_EXAMPLE}
                                    </Code>
                                </div>
                                <div
                                    className={`
                                    ${classes.hero__inner__right__editor__demo}
                                    ${
                                        view === 'demo'
                                            ? classes.hero__inner__right__editor__demo_front
                                            : ''
                                    }
                                `}
                                    role="button"
                                    tabIndex={view === 'demo' ? -1 : 0}
                                    aria-label="Show live demo"
                                    onClick={() => setView('demo')}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ')
                                            setView('demo');
                                    }}>
                                    <LPFormExample />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        className={`${classes.section} ${classes.features}`}>
                        <Typography
                            variant="heading4"
                            htmlElement="h2"
                            align="center">
                            How FormFusion stands out
                        </Typography>
                        <br />
                        <br />
                        <div
                            className={`${classes.section__inner} ${classes.features__inner}`}>
                            <div className={classes.features__card}>
                                <div className={classes.features__card__inner}>
                                    <span className="icon-check-square" />
                                    <Typography
                                        variant="heading5"
                                        htmlElement="h2">
                                        Built-in validation
                                    </Typography>
                                    <Typography variant="body1" htmlElement="p">
                                        Provides a large collection of
                                        thoroughly tested and ready to use
                                        validation rules.
                                    </Typography>
                                </div>
                            </div>
                            <div className={classes.features__card}>
                                <div className={classes.features__card__inner}>
                                    <span className="icon-package" />
                                    <Typography
                                        variant="heading5"
                                        htmlElement="h2">
                                        Intuitive
                                    </Typography>
                                    <Typography variant="body1" htmlElement="p">
                                        Practical solution based on native HTML
                                        form features neatly packaged into
                                        familiar React components and hooks. No
                                        learning required.
                                    </Typography>
                                </div>
                            </div>
                            <div className={classes.features__card}>
                                <div className={classes.features__card__inner}>
                                    <span className="icon-feather" />
                                    <Typography
                                        variant="heading5"
                                        htmlElement="h2">
                                        Lightweight
                                    </Typography>
                                    <Typography variant="body1" htmlElement="p">
                                        Minimal yet efficient library that does
                                        not rely on any external dependencies.
                                    </Typography>
                                </div>
                            </div>
                            <div className={classes.features__card}>
                                <div className={classes.features__card__inner}>
                                    <span className="icon-layers" />
                                    <Typography
                                        variant="heading5"
                                        htmlElement="h2">
                                        Compatible
                                    </Typography>
                                    <Typography variant="body1" htmlElement="p">
                                        Perfectly integrates with any UI library
                                        such as Material UI, Ant Design, Chakra
                                        UI, Reactstrap and many more.
                                    </Typography>
                                </div>
                            </div>
                        </div>
                        <br /> <br />
                    </section>
                    <section
                        className={`${classes.section} ${classes.services}`}>
                        <div className={classes.section__inner}>
                            <Typography
                                variant="heading4"
                                htmlElement="h2"
                                align="center">
                                What FormFusion includes
                            </Typography>
                            <br />
                            <br />
                            <div className={classes.services__cards}>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            Optimized Form components
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            FormFusion offers optimized form
                                            components such as Form, Input and
                                            Textarea to streamline your
                                            development process. The components
                                            are designed for efficiency, fast
                                            rendering and minimal resource
                                            usage. They are completely
                                            customizable and very easy to use.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.form}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            Learn more about components
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            500+ Validation rules
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            The validation library consists of
                                            over 500 validation rules. Whether
                                            it&apos;s simple text inputs or
                                            complex custom fields, we&apos;ve
                                            got you covered. With a wide array
                                            of validation rules, you can ensure
                                            data integrity and accuracy,
                                            tailored to your specific
                                            requirements.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.validation}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            See all validation rules
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            Input masking
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            FormFusion library provides input
                                            masking, allowing you to define
                                            custom formats and restrictions for
                                            user input. With this feature, you
                                            can easily enforce specific formats
                                            such as phone numbers, dates, or
                                            credit card numbers, ensuring data
                                            consistency and accuracy throughout
                                            your forms.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.masking}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            Use masking in your forms
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            Error handling
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            FormFusion takes care of error
                                            handling by providing automated
                                            error messages depending on the
                                            field type while also offering full
                                            field accessibility. The error
                                            messages are very easy to customize.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.form}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            Find out how errors are handled
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            Powerful custom hooks
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            By default all Form elements in
                                            FormFusion are uncontrolled to
                                            ensure the best performance and
                                            minimal re-rendering. To gain more
                                            control over the form fields,
                                            FormFusion offers custom react hooks
                                            that can be used to access field
                                            values, errors etc.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.useform}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            See all hooks
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                                <div className={classes.services__cards__card}>
                                    <div>
                                        <Typography
                                            variant="heading5"
                                            htmlElement="h2"
                                            margin={false}>
                                            Integration with UI libraries
                                        </Typography>
                                        <br />
                                        <Typography
                                            variant="body1"
                                            htmlElement="p"
                                            margin={false}>
                                            Works seamlessly with Material-UI,
                                            Ant Design, Reactstrap and more, so
                                            you keep your design system while
                                            gaining FormFusion&apos;s form
                                            logic.
                                        </Typography>
                                    </div>
                                    <Link
                                        href={`/${ROUTES.integrations}`}
                                        target="_blank"
                                        className={
                                            classes.services__cards__card__link
                                        }>
                                        <span
                                            className={
                                                classes.services__cards__card__link__text
                                            }>
                                            Integrate with your UI library
                                        </span>
                                        <span className="icon-arrow-right" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className={`${classes.section} ${classes.cta}`}>
                        <div
                            className={`${classes.section__inner} ${classes.cta__inner}`}>
                            <Typography
                                variant="heading3"
                                htmlElement="h2"
                                align="center">
                                Be part of
                                <span className={classes.gradientTextWarm}>
                                    &nbsp;the change.
                                </span>
                            </Typography>
                            <Typography
                                variant="body1"
                                htmlElement="p"
                                align="center">
                                Get started with FormFusion today and experience
                                the difference!
                                <br />
                                Explore our detailed documentation and dive into
                                the world of effortless form development.
                            </Typography>
                            <br />
                            <br />
                            <Button
                                size="large"
                                variant="primary"
                                onClick={() => goTo('/docs')}>
                                Get Started
                            </Button>
                        </div>
                    </section>
                </main>
                <div className={classes.section__footer}>
                    <LPFooter />
                </div>
            </div>
        </>
    );
};

export async function getStaticProps() {
    return {
        props: {}
    };
}

export default MainPage;
