import './App.css'
import MainComponet from './components/MainComponet'
import RightContent from './components/RightContent'
import Sidebar from './components/Sidebar'

function App() {

  return (
    <div className='flex'>
      <Sidebar />
      <MainComponet />
      <RightContent />
    </div>
  )
}

export default App
