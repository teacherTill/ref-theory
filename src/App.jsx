import AnimatedButton from './components/AnimatedButton/AnimatedButton'
import RefButton from './components/RefButton/RefButton'
import RefForm from './components/RefForm/RefForm'
import RefTimer from './components/RefTimer/RefTimer'
import ScrollBox from './components/ScrollBox/ScrollBox'

function App() {
  return (
    <div>
      <RefButton />
      {/* <AnimatedButton /> */}
      <ScrollBox />
      <RefForm />
      <RefTimer />
    </div>
  )
}

export default App
