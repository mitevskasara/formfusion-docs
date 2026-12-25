import { readFileSync } from 'fs';
import { join } from 'path';

export const readExampleSource = (fileName: string) =>
    readFileSync(join(process.cwd(), 'src', 'examples', fileName), 'utf8');
