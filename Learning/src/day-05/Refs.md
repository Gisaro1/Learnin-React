Introduction: Why We Need Them
We know that React is declarative, and this feature is good, but there are some instances where we do still need to direct React so that we can achieve whatever we want. Then how can we achieve it?
React did think about that, and we can specify step-by-step directions using Portals and Refs in React.

1. useRef & the ref Prop
As we work with useRef, we come across a special prop named ref (which you attach to a JSX element, like <input ref={inputRef} />).

There’s just one important thing to note: to get hold of the connected element, you must access a special current prop on the created Ref object (myRef.current). This is required because React stores the value assigned to the Ref object in a nested object, accessible via the current property ({ current: ... }).

Should You Always Use Refs Instead of State?
Since Refs can be used to get quick and easy access to DOM elements, the question that might come up is whether you should always use Refs instead of state.
The clear answer to this question is “no.”

State (useState) triggers a component re-render when updated, keeping the UI in sync with data.

Refs (useRef) do not trigger a re-render when ref.current changes, so changing a ref will not update what appears on screen.


2.Using Refs for More than DOM Access
Besides pointing to DOM elements, useRef can also hold any mutable value that needs to survive across re-renders without causing the component to re-render when it changes—such as a timer/interval ID (setInterval), a previous value, or a flag tracking whether something already ran.

3. Controlled versus Uncontrolled Components
Using Refs, as shown in the example above, leads to more imperative code in the end. It’s imperative code because instead of defining the desired user interface state via JSX (which would be declarative), individual step-by-step instructions are added in JavaScript.   Uncontrolled components: When using Refs to read or manipulate data as shown in the previous sections of this chapter, you are building so-called uncontrolled components. The components are considered “uncontrolled” because React is not directly controlling the UI state. Instead, values are read directly from other components or the DOM (for example, reading inputRef.current.value on submit).   Controlled components: React manages the input’s value directly through state (value={text} + onChange), so React is the single source of truth on every keystroke.

4. Portals to the Rescue
A Portal, in React’s world, is a feature that allows you to instruct React to insert a DOM element in a different place in the real DOM than where it would normally be inserted—while still keeping the component inside the normal React component tree (so props, context, and React event bubbling still work as usual).