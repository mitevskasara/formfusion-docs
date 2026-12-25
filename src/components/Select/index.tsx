import { KeyboardEvent, useEffect, useId, useRef, useState } from 'react';

import classes from './select.module.scss';

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

interface SelectProps<T extends SelectOption> {
    options: T[];
    value?: string;
    onChange: (option: T) => void;
    label?: string;
    placeholder?: string;
}

const Select = <T extends SelectOption>({
    options,
    value,
    onChange,
    label,
    placeholder
}: SelectProps<T>) => {
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const optionRefs = useRef<(HTMLLIElement | null)[]>([]);
    const id = useId();
    const labelId = `${id}-label`;
    const listId = `${id}-list`;
    const selected = options.find((option) => option.value === value);
    const enabledIndexes = options
        .map((option, index) => (option.disabled ? -1 : index))
        .filter((index) => index >= 0);

    useEffect(() => {
        const onClickAway = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node))
                setOpen(false);
        };
        document.addEventListener('click', onClickAway);
        return () => document.removeEventListener('click', onClickAway);
    }, []);

    useEffect(() => {
        if (open && activeIndex >= 0) optionRefs.current[activeIndex]?.focus();
    }, [open, activeIndex]);

    const openMenu = () => {
        const selectedIndex = options.findIndex(
            (option) => option.value === value && !option.disabled
        );
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : enabledIndexes[0]);
        setOpen(true);
    };

    const close = () => {
        setOpen(false);
        buttonRef.current?.focus();
    };

    const choose = (option: T) => {
        if (option.disabled) return;
        onChange(option);
        close();
    };

    const move = (step: number) => {
        const position = enabledIndexes.indexOf(activeIndex);
        const next =
            enabledIndexes[
                Math.min(
                    Math.max(position + step, 0),
                    enabledIndexes.length - 1
                )
            ];
        setActiveIndex(next);
    };

    const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            openMenu();
        } else if (event.key === 'Escape') {
            setOpen(false);
        }
    };

    const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
        const keys: Record<string, () => void> = {
            ArrowDown: () => move(1),
            ArrowUp: () => move(-1),
            Home: () => setActiveIndex(enabledIndexes[0]),
            End: () =>
                setActiveIndex(enabledIndexes[enabledIndexes.length - 1]),
            Escape: close,
            Tab: () => setOpen(false),
            Enter: () => choose(options[activeIndex]),
            ' ': () => choose(options[activeIndex])
        };
        const action = keys[event.key];
        if (!action) return;
        if (event.key !== 'Tab') event.preventDefault();
        action();
    };

    return (
        <div className={classes.select} ref={rootRef}>
            {label && (
                <label
                    id={labelId}
                    className={classes.select__label}
                    htmlFor={id}>
                    {label}
                </label>
            )}
            <button
                id={id}
                ref={buttonRef}
                type="button"
                className={classes.select__control}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={open ? listId : undefined}
                onClick={() => (open ? setOpen(false) : openMenu())}
                onKeyDown={onButtonKeyDown}>
                <span
                    className={
                        selected ? undefined : classes.select__placeholder
                    }>
                    {selected?.label ?? placeholder}
                </span>
                <span
                    className={`${classes.select__chevron} ${
                        open ? classes.select__chevron_open : ''
                    }`}
                    aria-hidden
                />
            </button>
            {open && (
                <ul
                    id={listId}
                    className={classes.select__menu}
                    role="listbox"
                    aria-labelledby={label ? labelId : id}
                    onKeyDown={onListKeyDown}>
                    {options.map((option, index) => (
                        <li
                            key={option.value}
                            ref={(element) => {
                                optionRefs.current[index] = element;
                            }}
                            role="option"
                            aria-selected={option.value === value}
                            aria-disabled={option.disabled}
                            tabIndex={index === activeIndex ? 0 : -1}
                            className={[
                                classes.select__menu__option,
                                option.value === value &&
                                    classes.select__menu__option_selected,
                                option.disabled &&
                                    classes.select__menu__option_disabled
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            onClick={() => choose(option)}>
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Select;
