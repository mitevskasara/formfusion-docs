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
    const rootRef = useRef<HTMLDivElement>(null);
    const id = useId();
    const selected = options.find((option) => option.value === value);

    useEffect(() => {
        const onClickAway = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('click', onClickAway);
        return () => document.removeEventListener('click', onClickAway);
    }, []);

    const choose = (option: T) => {
        if (option.disabled) return;
        onChange(option);
        setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'Escape') setOpen(false);
    };

    return (
        <div className={classes.select} ref={rootRef}>
            {label && (
                <label className={classes.select__label} htmlFor={id}>
                    {label}
                </label>
            )}
            <button
                id={id}
                type="button"
                className={classes.select__control}
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen((current) => !current)}
                onKeyDown={onKeyDown}>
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
                <ul className={classes.select__menu} role="listbox">
                    {options.map((option) => (
                        <li
                            key={option.value}
                            role="option"
                            aria-selected={option.value === value}
                            aria-disabled={option.disabled}
                            tabIndex={option.disabled ? -1 : 0}
                            className={[
                                classes.select__menu__option,
                                option.value === value &&
                                    classes.select__menu__option_selected,
                                option.disabled &&
                                    classes.select__menu__option_disabled
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            onClick={() => choose(option)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    choose(option);
                                }
                            }}>
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Select;
