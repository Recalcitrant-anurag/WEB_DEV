// jsx can only have one parent element when being returned by App component
const App = () => {
  const name='John';
  const x=10,y=20;
  const names=['Brad','Mary','Joe','Sara'];
  const loggedIn=true;
  const styles={
    color:'red',
    fontSize:'55px'
  }
  return (
    // an empty html tag is called fragment <>
    <>
    <div className="text-5xl">App</div>
    {/* can do styles inside. but don't do this */}
    <p style={{color: 'red',fontSize:'24px'}}>Hello</p>
    <p style={styles}>Hello {name}</p>
    <p>
      the sum of {x} and {y} is {x+y}
    </p>
    <ul>
      {/* key={index}: When rendering a list, React requires a unique key prop on each item so it can efficiently track which items change, are added, or are removed. (Note: Using the array index works for static lists, though unique IDs from data are preferred in production apps). */}
      {names.map((name,index)=>(
        <li key={index}>{name}</li>
      ))}
    </ul>
    {/* Since if/else statements cannot be used directly inside JSX curly braces, React developers use inline operators: */}
    {loggedIn ? <h1>Hello Member</h1>: ''}
    {loggedIn && <h1>Hello Anurag</h1>}
    </>
  )
}

export default App