Before react 16.8 
People were using this ES6 class with a render() method that returned JSX
So what was the function of render()?
this render was used to read this.state and this.props and then returned JSX

One thing also at that time there were no state slice this means that all states lived inside one {this.state} object and every update went through {this.setState(...)} on that object

and the very reason why it did behaved like that is because a class component is a single object instance

While dealing with classes there are things you can't miss such as Lifecycles Methods
1.componentDidMount:Runs once immediately after the component's initial output is inserted into the DOM
2.componentsDidUpdate:Runs after every re-render except the first, once the DOM reflects the new props or state.
3.componentWillUnmount:Runs once right before React removes the component and destroys its instance.

In new version of react they have some corresponding way we can use this method but in syntsugar way
1.Mount ([] empty dependency array): Runs setup after initial mount, and runs the returned cleanup function when the component unmounts.

2.Update ([dep] dependency array): Runs setup after mount and again after re-renders whenever a dependency in [dep] changes—running the previous effect's cleanup first before running the new setup.

3.Unmount (returned cleanup function): Any function returned from useEffect cleans up before the effect re-runs and when the component unmounts.
