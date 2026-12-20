# Unitwise roadmap

[Try Unitwise](https://somiltech7374.github.io/Unitwise/) · [Suggest a change](https://github.com/Somiltech7374/Unitwise/issues/new/choose)

## Available in 2.0

Ten calculators cover business, borrowing and financial planning. Each has an example, an explanation, a comparison view and CSV export. The loan, mortgage, depreciation, savings and NPV tools include annual schedules.

## Next priorities

These are proposals. The order can change as people report what they need.

| Priority | Problem | How to verify the improvement |
| --- | --- | --- |
| 1 | Long forms push results below the screen on phones. | At 375 px wide, jump from an input to results and back without losing edits. Verify keyboard navigation too. |
| 2 | A student can see the formula but may struggle to substitute their own values. | Show the arithmetic for break-even using current inputs. Test a fractional threshold and a zero contribution. |
| 3 | A borrower may want to compare payment options before renewal. | Let the user pick a term shorter than amortization and show interest, principal repaid and the balance at renewal. Reconcile with the annual schedule. |

## Maintenance

- Verify any reported calculation discrepancy with fictional inputs and an independent calculation. Add a failing test before fixing a confirmed bug.
- Review the [CRA rate table](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html) before changing sales tax. Record the effective date, source and affected regions. Update examples and tests together.
- Before publishing, run the tests, review the phone layout, check CSV output and verify the deployed site.

See the [contribution guide](CONTRIBUTING.md) for ways to help.
