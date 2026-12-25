import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Form, Input } from 'formfusion';
import Typography from '@/components/Typography';
import Button from '@/components/Button';

import classes from './footer.module.scss';

const Footer = () => {
    const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const year = new Date().getFullYear();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        return () => {
            if (successTimer.current) clearTimeout(successTimer.current);
        };
    }, []);

    const handleSubscribe = async (data: { email?: string }) => {
        try {
            await axios.post('/api/subscribe', { email: data.email });
            setError('');
            setSuccess('Thank you for subscribing!');
            if (successTimer.current) clearTimeout(successTimer.current);
            successTimer.current = setTimeout(() => setSuccess(''), 5000);
        } catch (error) {
            setError('Subscription failed. Please try again.');
        }
    };

    return (
        <footer className={classes.footer}>
            <div className={classes.footer__inner}>
                <div className={classes.footer__inner__navigation}>
                    <nav className={classes.footer__inner__navigation__item}>
                        <Typography variant="subtitle2" htmlElement="h3">
                            Resources
                        </Typography>
                        <Link href="/docs#installation">Installation</Link>
                        <Link href="/docs#example">Example</Link>
                        <Link href="/docs/api/form">API Reference</Link>
                    </nav>
                    <nav className={classes.footer__inner__navigation__item}>
                        <Typography variant="subtitle2" htmlElement="h3">
                            Integration
                        </Typography>
                        <Link href="/docs/integrations/mui" target="_blank">
                            Material UI
                        </Link>
                        <Link
                            href="/docs/integrations/antdesign"
                            target="_blank">
                            Ant Design
                        </Link>
                        <Link
                            href="/docs/integrations/chakraui"
                            target="_blank">
                            Chakra UI
                        </Link>
                        <Link
                            href="/docs/integrations/reactstrap"
                            target="_blank">
                            Reactstrap
                        </Link>
                    </nav>
                    <nav className={classes.footer__inner__navigation__item}>
                        <Typography variant="subtitle2" htmlElement="h3">
                            Get in touch
                        </Typography>
                        <Link
                            href="https://www.linkedin.com/in/sara-mitevska-75a4a6152"
                            rel="nofollow"
                            target="_blank"
                            title="LinkedIn">
                            LinkedIn
                        </Link>
                        <Link
                            href="https://github.com/corelabui"
                            rel="nofollow"
                            target="_blank"
                            title="Github">
                            Github
                        </Link>
                        <Link
                            href="https://twitter.com/formfusionjs"
                            rel="nofollow"
                            target="_blank"
                            title="Twitter">
                            Twitter
                        </Link>
                    </nav>
                    <nav className={classes.footer__inner__navigation__item}>
                        <Typography variant="subtitle1" htmlElement="h3">
                            Subscribe to our newsletter
                        </Typography>
                        <Form
                            className={classes.footer__inner__subscribe__form}
                            onSubmit={handleSubscribe}>
                            <Input
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                type="email"
                                aria-label="Email address"
                                classes={{
                                    root: classes.footer__inner__subscribe__form__field
                                }}
                            />
                            <Button type="submit" variant="secondary">
                                Subscribe
                            </Button>
                        </Form>
                        {error && (
                            <Typography
                                variant="body1"
                                htmlElement="span"
                                color="var(--error)">
                                {error}
                            </Typography>
                        )}
                        {success && (
                            <Typography
                                variant="body1"
                                htmlElement="span"
                                margin={false}>
                                {success}
                            </Typography>
                        )}
                    </nav>
                </div>
                <br />
                <Typography
                    variant="caption"
                    margin={false}
                    className={classes.footer__copyright}>
                    Copyright © {year} FormFusion. All rights reserved.
                </Typography>
            </div>
        </footer>
    );
};

export default Footer;
