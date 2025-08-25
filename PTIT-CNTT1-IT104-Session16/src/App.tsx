import SubjectListbai1 from './components/SubjectListbai1'
import LoginStatusbai2 from './components/LoginStatusbai2'
import Buttonbai3 from './components/Buttonbai3'
import ClickCounterBai4 from './components/ClickCounterBai4'
import UserFormbai5 from './components/UserFormbai5'
import ThemeSwitcher from './components/ThemeSwitcher'
import Bai7 from './components/Bai7'
import './App.css'

function App() {

  return (
    <div className='baitap'>
      <div className='bai1'>
        <h2>Bai 1</h2>
        <SubjectListbai1></SubjectListbai1>
      </div>
      <div className='bai2'>
        <h2>Bai 2</h2>
        <LoginStatusbai2></LoginStatusbai2>
      </div>
      <div className='bai3'>
        <h2>Bai 3</h2>
        <Buttonbai3></Buttonbai3>
      </div>
      <div className='bai4'>
        <h2>Bai 4</h2>
        <ClickCounterBai4></ClickCounterBai4>
      </div>
      <div className='bai5'>
        <h2>Bai 5</h2>
        <UserFormbai5></UserFormbai5>
      </div>
      <div className='bai6'>
        <h2>Bai 6</h2>
        <ThemeSwitcher></ThemeSwitcher>
      </div>
      <div className='bai7'>
        <h2>Bai 7</h2>
        <Bai7></Bai7>
      </div>
    </div>
  )
}

export default App
