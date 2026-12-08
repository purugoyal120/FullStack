import './App.css'
import MyComponent from './button'

function App() {
  
  return (
    <>
      <MyComponent
      btntype= {"submit"}
      btnText= "Click Me"/>
      <MyComponent btntype={"button"} btnText= "Click this"/>
      <MyComponent btnText= "Reset"/>
    </>
  )
}

export default App