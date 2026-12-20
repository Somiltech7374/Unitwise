# Contributing to Unitwise

## Try a calculator

[Open Unitwise](https://somiltech7374.github.io/Unitwise/) and change one number. Did the result make sense? [Report a problem or suggest an improvement](https://github.com/Somiltech7374/Unitwise/issues/new/choose). Use fictional amounts. Public issues should never contain account numbers, personal financial records or private screenshots.

For example, set price to $45, variable cost to $30, fixed costs to $2,400 and volume to 150. The $15 contribution covers fixed costs at 160 units. At 150 units the loss is $150. Include the calculation you expected and what appeared on screen.

## Change the code

1. Check the [roadmap](ROADMAP.md) and [open issues](https://github.com/Somiltech7374/Unitwise/issues). For larger changes, describe the use case before implementing it.
2. Fork the repository and make a branch for one change. Open `index.html` locally. No package installation or build is needed.
3. Keep calculations in the first script and UI behaviour in the second. Keep inputs on the device. Avoid external scripts and requests containing user data.
4. Add test cases to `test.cjs`. Include an ordinary case, an edge case and invalid input. Show the independent calculation or official reference for any formula or rate change.
5. Run `node test.cjs` with Node.js 18 or newer from the project root. Try the affected calculator at phone and desktop widths. Check keyboard input, scenario comparison, CSV export and reset.
6. Open a pull request against `main`. Explain what changed, how you checked it and any limitations. Link an issue if one exists.

## Review checklist

Check units, signs, rounding and zero denominators. Confirm that labels and assumptions match the calculation. Update the README when behaviour changes. New code should remain usable offline and follow the [MIT licence](LICENSE).
