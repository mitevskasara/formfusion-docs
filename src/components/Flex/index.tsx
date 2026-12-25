import { CSSProperties, forwardRef, HTMLAttributes } from 'react';

import classes from './flex.module.scss';

type Direction = 'row' | 'row-reverse' | 'column' | 'column-reverse';
type Alignment =
    | 'baseline'
    | 'center'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'stretch'
    | 'space-between'
    | 'space-around'
    | 'space-evenly'
    | 'unset';

const toFlexValue = (value: Alignment) =>
    value === 'start' || value === 'end' ? `flex-${value}` : value;

interface Spacing {
    margin?: string;
    padding?: string;
}

interface FlexProps extends HTMLAttributes<HTMLDivElement>, Spacing {
    direction?: Direction;
    xs?: Direction;
    sm?: Direction;
    md?: Direction;
    lg?: Direction;
    wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
    alignItems?: Alignment;
    alignContent?: Alignment;
    justifyContent?: Alignment;
    gap?: number | string;
}

type FlexStyle = CSSProperties & Record<`--${string}`, string>;

const Flex = forwardRef<HTMLDivElement, FlexProps>(
    (
        {
            direction = 'row',
            xs,
            sm,
            md,
            lg,
            wrap = 'nowrap',
            alignItems = 'unset',
            alignContent = 'unset',
            justifyContent = 'start',
            gap = 1,
            margin,
            padding,
            className,
            style,
            children,
            ...rest
        },
        ref
    ) => {
        const flexStyle: FlexStyle = {
            ...style,
            flexWrap: wrap,
            alignItems: toFlexValue(alignItems),
            alignContent: toFlexValue(alignContent),
            justifyContent: toFlexValue(justifyContent),
            gap: typeof gap === 'number' ? `${gap}em` : gap,
            margin,
            padding,
            '--direction': direction,
            '--xs-direction': xs ?? direction,
            '--sm-direction': sm ?? direction,
            '--md-direction': md ?? direction,
            '--lg-direction': lg ?? direction
        };

        return (
            <div
                {...rest}
                ref={ref}
                className={[classes.flex, className].filter(Boolean).join(' ')}
                style={flexStyle}>
                {children}
            </div>
        );
    }
);

Flex.displayName = 'Flex';

interface FlexItemProps extends HTMLAttributes<HTMLDivElement>, Spacing {
    flex?: string;
    order?: number;
    alignSelf?: Alignment | 'auto';
}

export const FlexItem = forwardRef<HTMLDivElement, FlexItemProps>(
    (
        { flex, order, alignSelf, margin, padding, style, children, ...rest },
        ref
    ) => (
        <div
            {...rest}
            ref={ref}
            style={{
                ...style,
                flex,
                order,
                alignSelf:
                    alignSelf && alignSelf !== 'auto'
                        ? toFlexValue(alignSelf)
                        : alignSelf,
                margin,
                padding
            }}>
            {children}
        </div>
    )
);

FlexItem.displayName = 'FlexItem';

export default Flex;
