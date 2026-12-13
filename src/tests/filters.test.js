import reducer, { setEndDate, setStartDate, setTextFilter, sortByAmount, sortByDate } from '../slices/filters';

test('text, sort and date actions update the filters', () => {
    let state = reducer(undefined, { type: '@@init' });
    state = reducer(state, setTextFilter('rent'));
    state = reducer(state, sortByAmount());
    state = reducer(state, setStartDate('2026-02-01'));
    state = reducer(state, setEndDate(null));
    expect(state).toMatchObject({ text: 'rent', sortBy: 'amount', startDate: '2026-02-01', endDate: null });

    state = reducer(state, sortByDate());
    expect(state.sortBy).toBe('date');
});

test('defaults to the current calendar month', () => {
    const state = reducer(undefined, { type: '@@init' });
    expect(state.startDate).toMatch(/^\d{4}-\d{2}-01$/);
    expect(state.endDate).toMatch(/^\d{4}-\d{2}-(28|29|30|31)$/);
});
