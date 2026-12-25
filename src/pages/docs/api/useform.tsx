import React from 'react';
import Typography from '@/components/Typography';
import Button from '@/components/Button';
import Flex from '@/components/Flex';

import MainLayout from '@/components/MainLayout';
import Link from '@/components/Link';
import FooterNavigation from '@/components/FooterNavigation';
import Section from '@/components/Section';
import META_DATA, { SITE_URL } from '@/constants/metaData';
import PropsTable from '@/components/PropsTable';
import Code from '@/components/Code';
import Property from '@/components/Property';

import { USEFORM_USAGE, USEFORMSTATE_USAGE } from '@/constants/examples';
import ROUTES from '@/constants/routes';
const useFormParams = require(`@/data/useform.json`);
const config = require(`@/data/config.json`);

const UseForm = () => {
    return (
        <MainLayout
            {...{
                ...META_DATA,
                description:
                    'Custom React hook that offers access to the essential features of the Form component including: values, errors, touched fields, form utils & more.',
                title: `Useform hook: Custom react hook for form management`,
                canonical: `${SITE_URL}/${ROUTES.useform}`
            }}>
            <Section title="UseForm hook" margin={false} titleVariant="p">
                <h1 className="hidden">
                    Useform hook: Custom react hook designed for advanced form
                    management.
                </h1>
                <h2 className="hidden">
                    Offers access to the essential features of the Form
                    component including: values, errors, touched fields, form
                    utils & more.
                </h2>
                <Typography variant="body1">
                    UseForm is a specialized custom <b>React hook</b> designed
                    for advanced form management, serving as the foundational
                    core for the
                    <Link href={`/${ROUTES.form}`}>&nbsp;Form component</Link>.
                    This hook comes in handy when you require greater control
                    over your forms, offering access to essential objects such
                    as values and errors. It&apos;s particularly valuable when
                    you opt for alternative Field components that differ from
                    FormFusion&apos;s&nbsp; default{' '}
                    <Link href={`/${ROUTES.input}`}>Input</Link>,
                    <Link href={`/${ROUTES.textarea}`}>&nbsp;Textarea</Link> and{' '}
                    <Link href={`/${ROUTES.select}`}>Select</Link> components.
                    With UseForm, you can tailor your form management to your
                    specific needs, ensuring a flexible and adaptable solution
                    for your web development projects.
                    <br />
                    <br />
                    In TypeScript, <b>useForm</b> also accepts an optional
                    generic so <code>values</code> comes back typed instead of
                    <code> {`{ [key: string]: any }`}</code>, e.g.{' '}
                    <code>{`useForm<{ email: string }>({ ... })`}</code>.
                </Typography>
                <br />
                <Typography variant="heading5" htmlElement="h3">
                    Available parameters
                </Typography>
                <PropsTable data={useFormParams} />
                <br />
                <Typography variant="heading5" htmlElement="h3">
                    Available configuration
                </Typography>
                <br />
                <Typography variant="body1">
                    The <b>UseForm hook</b> yields the entire form
                    configuration, which you can use to tailor your form
                    management precisely as desired. Here&apos;s an example of
                    how to implement it:
                </Typography>
                <br />
                <Code language="javascript" canCopy={false}>
                    {
                        'const config = useForm({onSubmit: (values) => {console.log(values)}});'
                    }
                </Code>
                <br />
                <Typography variant="body1">
                    In the provided code snippet, the{' '}
                    <Property>config</Property> variable includes the following
                    essential configuration parameters:
                </Typography>
                <PropsTable data={config} />
                <br />
                <Typography variant="heading5" htmlElement="h3">
                    Re-renders
                </Typography>
                <Typography variant="body1">
                    <b>useForm</b> doesn&apos;t re-render your component while
                    people type. Each field subscribes to its own value and
                    error, and the component that calls <b>useForm</b>{' '}
                    re-renders only for the state it reads during render:
                    reading <code>config.errors</code> re-renders it when errors
                    change, and reading nothing never re-renders it. In event
                    handlers, read <code>config.values</code> freely. It always
                    returns the current values and doesn&apos;t subscribe.
                </Typography>
                <br />
                <Typography variant="heading5" htmlElement="h3">
                    Reading part of the state with useFormState
                </Typography>
                <Typography variant="body1">
                    To show part of the form state elsewhere, use{' '}
                    <b>useFormState(form, selector)</b>. The selector receives{' '}
                    <code>values</code>, <code>errors</code> and{' '}
                    <code>touched</code>, and the component re-renders only when
                    the selected value changes. In this example the button
                    re-renders only when the username goes from empty to filled,
                    or back, not on every letter.
                </Typography>
                <br />
                <Code language="javascript">{USEFORMSTATE_USAGE}</Code>
                <br />
                <Typography variant="body1">
                    Return a plain value or <code>state.values</code> itself,
                    never a new object or array, since a new object counts as a
                    change on every update. To show many values live, such as a
                    summary of the whole form, put{' '}
                    <code>useFormState(form, (state) =&gt; state.values)</code>{' '}
                    in a small component, so only that component re-renders.
                </Typography>
                <br />
                <Flex
                    justifyContent="space-between"
                    alignItems="center"
                    margin="3em 0 2em 0">
                    <Typography
                        variant="heading5"
                        htmlElement="h3"
                        margin={false}>
                        Example
                    </Typography>
                    <Button>
                        <Link
                            href="https://stackblitz.com/edit/vitejs-vite-pxpcbc?file=src%2FApp.tsx"
                            rel="nofollow"
                            target="_blank"
                            icon="stackblitz"
                            internal={false}
                            color={'var(--on-primary)'}>
                            Try it out&nbsp;&nbsp;
                        </Link>
                    </Button>
                </Flex>
                <Code language="javascript" canCopy={false}>
                    {USEFORM_USAGE}
                </Code>
            </Section>
            <FooterNavigation url={`/${ROUTES.connect}`} title="useConnect" />
        </MainLayout>
    );
};

export async function getStaticProps() {
    return {
        props: {}
    };
}

export default UseForm;
