const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

// amounts are stored in cents
export const formatCents = (cents) => formatter.format(cents / 100);

// '12.5' -> 1250, or null when the input is not a valid amount
export const parseAmountToCents = (value) => {
    const number = Number(value);
    if (value === '' || !Number.isFinite(number) || number < 0) {
        return null;
    }
    return Math.round(number * 100);
};
