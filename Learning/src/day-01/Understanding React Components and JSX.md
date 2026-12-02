Understanding React Components and JSX
What are the components this are reusable building blocks that are combined to compose the final user interface

What does creatRoot means this is a method that will instruct react React to create a new entry point which will be used to inject
the generated user interface into the actual HTML document that will be served to website visitors. 

This render() method tells React which content (i.e., which React component) should be injected into
that root entry point.

Therefore, elements like <div>, when
used in JSX code, also aren’t normal HTML elements because you don’t write HTML code. It might
look like that, but it’s inside a .jsx file and it’s not HTML markup. Instead, it’s this special JSX code.
It is important to keep this in mind.

JSX is syntactical sugar that is provided by the build workflow that’s part of the overall React project


How do you use props in your components? And when do you need them?
The second question will be answered in greater detail a little bit later. For the moment, it’s enough
to know that you typically will have some components that are reusable and, therefore, need props
and some components that are unique and might not need props.
The “how” part of the question is the more important part at this point, and this part can be split into
two complementary problems:
1. Passing props to components
2. Consuming props in a component

That’s what prop drilling/prop chains is all about: you forward a prop from a component that doesn’t
really need it to another component that does need it.