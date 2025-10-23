# JavaScript Strings & Conditionals Feedback

Great work on tackling these JavaScript fundamentals! You've shown solid understanding of conditionals, string manipulation, and function structure. Your code demonstrates good problem-solving skills, and I can see you're thinking through the logic carefully. Let's polish up a few areas to make your code even stronger.

Also when submitting the assignments make sure that you do so in a pull request and do not push up to main.

## General Suggestions

Here are some JavaScript topics to study and practice:

- **if/else vs guard clauses**: `if (condition) return early;` vs `if (condition) { ... } else { ... }`
- **Comparison operators**: `===` (strict equality) vs `==` (loose equality) - prefer `===`
- **typeof quirks**: `typeof null` returns `"object"`, `typeof []` returns `"object"`
- **Number.isNaN()**: Better than `== NaN` for checking NaN values
- **Array.isArray()**: Check if something is an array
- **Math methods**: `Math.ceil()`, `Math.floor()`, `Math.round()`
- **String methods**: `toUpperCase()`, `toLowerCase()`, `slice()`, `indexOf()`
- **Modulo operator**: `%` for remainders and cycling through values
- **Ternary operator**: `condition ? trueValue : falseValue`
- **module.exports**: Exporting functions for testing

## File-by-File Hints

### src/from-scratch.js

**General cleanup notes:**
- Remove the `debugger` statement on line 100
- Use `===` instead of `==` for comparisons
- Remove console.log statements from debug.js
- Check your boundary conditions carefully

#### measureRain
Your logic is mostly correct! The issue is with the boundary condition. Look at the test: `measureRain(2)` should return `'average'`, not `'dry'`. Check your `<=` vs `<` operators. Hint: `if (inches < 2)` vs `if (inches <= 2)`

#### happyBirthdayPet
Good use of `==` here since you're comparing strings, but consider using `===` for consistency. Your logic looks correct - check the test cases to verify your age boundaries.

#### funTypes
Great use of `Array.isArray()`! The issue is with NaN checking. `== NaN` doesn't work reliably. Try: `Number.isNaN(jsType)` instead. Also, make sure you have a return statement for all code paths.

#### rounder
Perfect! Your Math methods are correct. Just make sure you have a return statement for all possible inputs.

#### formatName
Excellent approach with the loops! This works well. Consider if there are any string methods that could simplify this, like `charAt()` or `substring()`.

#### extractDomain
Good use of `indexOf()`! The issue is with your slice parameters. `slice(start, end)` - you want everything after the "@" symbol. Hint: `email.slice(domain + 1)` or `email.slice(domain + 1, email.length)`

#### startsWithVowel
Good logic! The issue is case sensitivity. The test expects `startsWithVowel('Elephant')` to return `true`. Try: `firstLetter.toLowerCase()` before checking vowels.

#### rotate
Great problem-solving approach! Your logic is correct. The issue might be with edge cases. Test with `rotate('xyz', 3)` - it should return `'xyz'`. Consider using modulo: `const pos = num % str.length;`

### src/modify.js

#### wildlyBiasedReview
You're on the right track with the guard clause! The issue is that you're missing the return statement. Try: `if (location !== "NYC") { console.log('Yea that place is cool I guess'); return; }`

#### getWeatherReport
Good start! The goal is to build one `weatherReport` variable and log it once. Try: `let weatherReport = "";` at the top, then build the message, then `console.log(weatherReport); console.log("And that's your report!");` at the end.

### src/debug.js

#### coolnessGauge
The ternary logic is backwards! Look at the test: `coolnessGauge(4)` should return `'You are downright chilly!'`. Try: `numOfFridges >= 5 ? 'You are downright chilly!' : 'You need more fridges.'`

#### funkoPopAddictionLevel
Your logic looks correct! Check the test cases carefully - there might be an off-by-one error in your boundary conditions.

#### returnPositiveNegativeZero
Perfect! You've already simplified it to use if/else instead of chained ternaries. Just remove the `console.log` statement.

## Testing & Iteration Tips

- Run tests with: `npm test`
- Run tests in watch mode: `npm run test:w`
- Read test failures carefully - they tell you exactly what's expected vs what you got
- Make small changes and test frequently
- Use `console.log()` to debug your values (but remove them before submitting)

## Style & Learning Tips

- Choose one function style and stick with it (arrow functions vs function declarations)
- Break complex problems into smaller helper functions
- Add comments for tricky logic
- Use descriptive variable names
- Practice with different approaches - there's often more than one way to solve a problem

## Final Checklist

- [ ] Remove `debugger` statement from from-scratch.js
- [ ] Remove `console.log(returnPositiveNegativeZero(0))` from debug.js
- [ ] Fix `measureRain` boundary condition (2 should return 'average')
- [ ] Fix `extractDomain` slice parameters (include the "@" symbol)
- [ ] Fix `startsWithVowel` case sensitivity
- [ ] Fix `rotate` edge cases (test with num >= str.length)
- [ ] Fix `wildlyBiasedReview` guard clause (add return statement)
- [ ] Refactor `getWeatherReport` to minimize repetition
- [ ] Fix `coolnessGauge` ternary logic (reverse the condition)
- [ ] Run all tests to verify fixes

