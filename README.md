# React Clock

> [React + Typescript cheat sheet](https://mate-academy.github.io/fe-program/js/extra/react-typescript)

Create a `Clock` class component that will update the time every second using a given markup:

> Here is [the working version](https://mate-academy.github.io/react_clock)

- [x] Print the current time on the page on page load.
- [x] Use `.toUTCString().slice(-12, -4)` to avoid timezone issues.
- [x] Update the time every second using `window.setInterval`.
- [x] Start the clock timer when the component is added to the page (`componentDidMount`).
- [x] Print the time to the DevTools every second using `console.log`.
- [x] Add an ESLint directive before `console.log` to ignore the `no-console` error:
    ```js
    // eslint-disable-next-line no-console
    console.log('some message');
    ```
- [x] Make `App` a class component.
- [x] Add the `hasClock` property to the `App` state.
- [x] Render the `Clock` only when `hasClock` is `true`.
- [x] Hide the `Clock` on a right mouse click (`contextmenu` event).
    ```js
    document.addEventListener('contextmenu', (event: MouseEvent) => {
      event.preventDefault(); // not to show the context menu

      // put your code here
    });
    ```
- [x] Show the `Clock` on a left mouse click (`click` event).
    ```js
    document.addEventListener('click', () => {});
    ```
- [x] Stop printing the time when the `Clock` is hidden by clearing its interval in `componentWillUnmount`.
- [x] Add `clockName` to the `App` state with the default value `Clock-0`.
- [x] Pass `clockName` to the `Clock` and display it beside the time:
    ```jsx
    <Clock name={this.state.clockName} />
    ```
- [x] Update `clockName` every `3300ms` using the existing `getRandomName` function.
- [ ] When the name changes, print a message with the old and new names using `console.warn` in `componentDidUpdate`:
    ```
    Renamed from oldName to newName
    ```

The click handlers currently change clock visibility as required. However, their document event listeners are not correctly removed, and the name update timer is not cleared when `App` unmounts.

![How to enable verbose level](./readme-files/enable-verbose-level.png)

> check in the console that a renaming message occurs after each 3-4 time messages.

![Expected console output](./readme-files/expected-console-output.png)

## Instructions
- Install Prettier Extention and use this [VSCode settings](https://mate-academy.github.io/fe-program/tools/vscode/settings.json) to enable format on save.
- Implement a solution following the [React task guideline](https://github.com/mate-academy/react_task-guideline#react-tasks-guideline).
- Use the [React TypeScript cheatsheet](https://mate-academy.github.io/fe-program/js/extra/react-typescript).
- Open one more terminal and run tests with `npm test` to ensure your solution is correct.
- Replace `<your_account>` with your Github username in the [DEMO LINK](https://Handsome010.github.io/react_clock/) and add it to the PR description.
