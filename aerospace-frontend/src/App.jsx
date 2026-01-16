import Gallery from './components/Gallery';

function App() {
  // Set this to true to see the Add/Delete buttons
  // Later, this will be determined by your Login logic
  const userIsAdmin = true; 

  return (
    <div className="App">
      <Gallery isAdmin={userIsAdmin} />
    </div>
  );
}

export default App;
