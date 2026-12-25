import { isValidElement, ReactNode } from 'react';

import Typography from '@/components/Typography';

import classes from './table.module.scss';

interface HtmlCell {
    text: string;
    node: boolean;
}

type Cell = string | number | HtmlCell | ReactNode;

interface TableProps {
    headers: string[];
    data: (object | null)[];
}

const isHtmlCell = (cell: Cell): cell is HtmlCell =>
    typeof cell === 'object' &&
    cell !== null &&
    !isValidElement(cell) &&
    'text' in cell;

const renderCell = (cell: Cell) => {
    if (typeof cell === 'string' || typeof cell === 'number') {
        return (
            <Typography variant="body2" margin={false}>
                {cell}
            </Typography>
        );
    }
    if (isHtmlCell(cell)) {
        return (
            <Typography
                variant="body2"
                margin={false}
                dangerouslySetInnerHTML={
                    cell.node ? { __html: cell.text } : undefined
                }>
                {cell.node ? undefined : cell.text}
            </Typography>
        );
    }
    return cell;
};

const Table = ({ headers, data }: TableProps) => (
    <table className={classes.table}>
        <thead>
            <tr>
                {headers.map((header) => (
                    <th key={header}>
                        <Typography
                            variant="subtitle2"
                            htmlElement="span"
                            margin={false}>
                            {header}
                        </Typography>
                    </th>
                ))}
            </tr>
        </thead>
        <tbody>
            {data
                .filter((row): row is object => row !== null)
                .map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {Object.entries(row).map(
                            ([key, cell]: [string, Cell]) => (
                                <td key={key}>{renderCell(cell)}</td>
                            )
                        )}
                    </tr>
                ))}
        </tbody>
    </table>
);

export default Table;
