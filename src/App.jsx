import './App.css'

function App() {

  const handleToggleTheme = () => {
    document.body.classList.toggle('dark')
  }

  return (
    <div>
      <h1 className='text-primary text-2xl'>hello world</h1>
      <button onClick={handleToggleTheme} className='p-3 rounded-2xl bg-foreground text-background'>Dark/Light</button>
    </div>
  )
}

export default App
