Handling Side Effects
Actions that are not directly related to producing a (new) user interface state often clash with React’s
component rendering cycle.

async/await is not used directly in the component function body because regular React
components must not be async functions. Such functions automatically return a promise
as a value (even without an explicit return statement), which is an invalid return value
for a React component.
That being said, there are indeed React components that are allowed to use async/await
and return a promise. So-called React Server Components are not restricted to returning
JSX code, strings, etc. This feature will be discussed in detail in Chapter 16, React Server
Components & Server Actions.

Understanding Side Effects
Sending an HTTP request, as in the preceding example, is not part of this main process, though. It
doesn’t directly influence the user interface. While the response data might eventually be output on
the screen, it definitely won’t be used in the exact same component render cycle in which the request
is sent (because HTTP requests are asynchronous tasks).

Side Effects Are Not Just about HTTP Requests

In general, any action that’s started upon the execution of a React component function is a side effect
if that action is not directly related to the main task of rendering the component’s user interface.
Here’s a non-exhaustive list of examples of side effects:
• Sending an HTTP request (as shown previously)
• Storing data to or fetching data from browser storage (for example, via the built-in localStorage
object)
• Setting timers (via setTimeout()) or intervals (via setInterval())
• Logging data to the console via console.log()
Not all side effects cause infinite loops, however. Such loops only occur if the side effect leads to a
state update.
 Side effects aren’t necessarily a problem and,
indeed, side effects like this can be used or tolerated.

But you also often need to deal with side effects such as the HTTP request from before. Sometimes,
you need to fetch data when a component renders—probably not for every render cycle, but typically
the first time it is executed (that is, when its generated user interface appears on the screen for the
first time).

Dealing with Side Effects with the useEffect() Hook
In order to deal with side effects such as the HTTP request shown previously in a safe way (that is,
without creating an infinite loop), React offers another core Hook: the useEffect() Hook.

How to Use useEffect()
