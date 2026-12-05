Working with Events and State

what is state => State is a React feature that allows developers to update internal data and trigger a UI update based on such data adjustments.

Hooks are another key concept of React
Hooks add special features and behaviors to the React components in which they are used. 

The useState() Hook is an extremely important and commonly used Hook as it enables you to manage
data inside a component, which, when updated, tells React to update the UI accordingly.

How exactly does the useState() Hook work and what does it do internally?
By calling useState() inside a component function, you register some data with React. It’s a bit like
defining a variable or constant in vanilla JavaScript. But there is something special: React will track
the registered value internally, and whenever you update it, React will re-evaluate the component
function in which the state was registered.

But how do these two values (the state value and the state-updating function) work together? What does
React do with them internally? How are these two array elements used (by React) to update the UI?

The state-updating function exposed by React (that second array element returned by useState())
does trigger some internal UI-updating effect though.This state-updating function does more than
set a new value; it also informs React that a state value changed and that the UI might therefore be
in need of an update.

what is state slices : You can manage multiple state values
How can we manage merge state object
