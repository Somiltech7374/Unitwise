# Unitwise

[Open the free calculator toolkit](https://somiltech7374.github.io/Unitwise/)

Ten calculators for accounting students, small businesses and households in Canada. Use the sidebar on desktop or the calculator menu on mobile. Amounts are in Canadian dollars. No installation, login, tracking scripts or remote calculation service required.

[Roadmap](ROADMAP.md) · [Contribute](CONTRIBUTING.md) · [Report a problem or suggest a feature](https://github.com/Somiltech7374/Unitwise/issues/new/choose)

## Try a price change

Start with **Break-even** and select **Compare scenarios**. Change the price from $50 to $45. At 150 sales per month and $30 variable cost, monthly operating profit falls from $600 to a loss of $150. The break-even threshold rises from 120 to 160 units.

Choose **Export CSV** to keep your inputs, results, comparison and any annual schedule. Choose **Print / PDF** to print the view. Expand the schedule first to include it. Changes are kept in memory while switching calculators and cleared on reload. Calculator links contain only the chosen tool.

## Calculators

| Tool                                                                   | What it calculates                                                    |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [Break-even](https://somiltech7374.github.io/Unitwise/#breakEven)      | Minimum whole units for cost recovery and a profit goal               |
| [Margin & markup](https://somiltech7374.github.io/Unitwise/#margin)    | Gross margin, cost markup and a target price rounded up to the cent   |
| [Sales tax](https://somiltech7374.github.io/Unitwise/#tax)             | Standard GST, HST, PST, RST and QST for all provinces and territories |
| [Depreciation](https://somiltech7374.github.io/Unitwise/#depreciation) | Straight-line and double-declining book values by year                |
| [Financial ratios](https://somiltech7374.github.io/Unitwise/#ratios)   | Liquidity, working capital, liabilities and equity                    |
| [Loan payment](https://somiltech7374.github.io/Unitwise/#loan)         | Monthly payments with monthly compounding                             |
| [Mortgage](https://somiltech7374.github.io/Unitwise/#mortgage)         | Fixed-rate monthly payments with semi-annual compounding              |
| [Savings growth](https://somiltech7374.github.io/Unitwise/#savings)    | Starting balance and recurring month-end deposits                     |
| [Net present value](https://somiltech7374.github.io/Unitwise/#npv)     | Equal annual net inflows and optional terminal proceeds               |
| [Monthly budget](https://somiltech7374.github.io/Unitwise/#budget)     | Take-home pay remaining after costs and planned savings               |

## Assumptions and references

Open **How this works** under each tool for the formula and its limits. These are estimates for learning and planning. Check loan terms, tax treatment and accounting policies before relying on results. Payments use full precision internally, so displayed amounts can differ by cents from a lender's schedule. Plans assume constant rates over the full horizon. Book depreciation excludes tax CCA.

- [Canada Revenue Agency rate table](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html) checked December 19, 2026. Rates are bundled for offline use. Only standard taxable sales on a common base are modelled.
- [Financial Consumer Agency of Canada mortgage calculator](https://itools-ioutils.fcac-acfc.gc.ca/MC-CH/MCCalc-CHCalc-eng.aspx)
- [OpenStax on cost-volume-profit analysis](https://openstax.org/books/principles-managerial-accounting/pages/3-summary)

## Development and feedback

Download index.html and open it in a browser for offline use. Run `node test.cjs` from the project root with Node.js 18 or newer. No dependencies. The first script contains the calculations and the second handles the user interface. To add a calculator, give it a unique ID, fields, method and run function in toolsList. Include normal, invalid and boundary examples in the tests.

[Report a bug or request a feature](https://github.com/Somiltech7374/Unitwise/issues/new/choose). Include the tool name, sample inputs, expected result and observed result. Use invented figures and leave personal details out of public issues.

## Release history

- **2.0** — Nine additional calculators, live charts, comparison, annual schedules, expanded CSV exports and printable results.
- **1.0** — Monthly break-even planner and CSV export.

[MIT licence](LICENSE)
