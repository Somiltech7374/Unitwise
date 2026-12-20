# Unitwise

Free Canadian accounting and break-even calculator

An offline monthly break-even planner for accounting students and small businesses. Download index.html and open it in a browser. No build, login, or network is needed. Reloading restores the example. Export a CSV to keep your scenario.

## Try a scenario

A service sells for CAD 50 and costs CAD 30 per booking. With CAD 2,400 monthly overhead, each booking contributes CAD 20. You need 120 bookings to break even and 170 to earn CAD 1,000. At 150 bookings, operating profit is CAD 600.

Change the price to CAD 45. At the same volume you now lose CAD 150. You need 160 bookings to break even.

## Method

All monetary inputs are converted to integer cents. Divide overhead plus desired operating profit by unit contribution and round up to a whole unit. A zero or negative contribution cannot cover positive overhead. The CSV uses be for minimum break-even units and target for minimum units to meet the goal.

Use a single product, constant costs and price, and amounts before sales tax. This is a planning exercise, not a tax return or cash-flow forecast.

[OpenStax, Managerial Accounting, Chapter 3](https://openstax.org/books/principles-managerial-accounting/pages/3-summary)

## Development

Run `node test.cjs` with Node.js 18 or newer. No packages required. The first script in index.html contains the calculation function and the second handles the interface.

For bug reports, give example inputs, the expected result and the actual result. Use invented numbers to protect business information. Include a regression test with changes to calculation logic.
