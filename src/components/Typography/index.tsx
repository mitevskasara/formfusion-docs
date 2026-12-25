import { CSSProperties, ElementType, forwardRef, ReactNode } from 'react';

import classes from './typography.module.scss';

type Variant =
    | 'heading1'
    | 'heading2'
    | 'heading3'
    | 'heading4'
    | 'heading5'
    | 'heading6'
    | 'subtitle1'
    | 'subtitle2'
    | 'body1'
    | 'body2'
    | 'caption';

const DEFAULT_ELEMENT: Record<Variant, ElementType> = {
    heading1: 'h1',
    heading2: 'h2',
    heading3: 'h3',
    heading4: 'h4',
    heading5: 'h5',
    heading6: 'h6',
    subtitle1: 'h6',
    subtitle2: 'h6',
    body1: 'p',
    body2: 'p',
    caption: 'span'
};

interface TypographyProps {
    variant: Variant;
    htmlElement?: ElementType;
    align?: 'left' | 'center' | 'right' | 'justify';
    margin?: boolean;
    overflow?: 'ellipsis' | 'clip';
    color?: string | false;
    className?: string;
    children?: ReactNode;
    dangerouslySetInnerHTML?: { __html: string };
}

const Typography = forwardRef<HTMLElement, TypographyProps>(
    (
        {
            variant,
            htmlElement,
            align,
            margin = true,
            overflow,
            color,
            className,
            children,
            dangerouslySetInnerHTML
        },
        ref
    ) => {
        const Element = htmlElement ?? DEFAULT_ELEMENT[variant];
        const classNames = [
            classes.typography,
            classes[variant],
            !margin && classes.noMargin,
            overflow && classes[overflow],
            align && classes[`align_${align}`],
            className
        ]
            .filter(Boolean)
            .join(' ');
        const style: CSSProperties | undefined = color ? { color } : undefined;

        if (dangerouslySetInnerHTML) {
            return (
                <Element
                    ref={ref}
                    className={classNames}
                    style={style}
                    dangerouslySetInnerHTML={dangerouslySetInnerHTML}
                />
            );
        }

        return (
            <Element ref={ref} className={classNames} style={style}>
                {children}
            </Element>
        );
    }
);

Typography.displayName = 'Typography';

export default Typography;
