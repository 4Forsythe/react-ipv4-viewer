export function formatPrimitiveToString(
    value: number | string | boolean
): string {
    if (typeof value === 'number') return String(value);
    if (typeof value === 'string' && value.length > 0) return value;

    if (typeof value === 'boolean' && value === true) return 'Yes';
    if (typeof value === 'boolean' && value === false) return 'No';

    return '';
}
