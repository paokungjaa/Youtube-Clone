import { Home, HomeIcon, PlaySquare, SquareBottomDashedScissors } from "lucide-react"
import "./Sidebarstyle.css"
const Sidebar = () => {
  return (
    <section id='Side'>
      <div className='side-pmr'>
        <a href="#!" className='item'>
          <div className='Icon'> <Home size={24} color="black" strokeWidth={1}/> </div>
          <div className='text'>หน้าเเรก</div>
        </a>
      </div>
      <div className='side-pmr'>
        <a href="#!" className='item'>
          <div className='Icon'><SquareBottomDashedScissors size={24} color="black" strokeWidth={1}/> </div>
          <div className='text'>Short</div>
        </a>
      </div>
      <div className='side-pmr'>
        <a href="#!" className='item'>
          <div className='Icon'><PlaySquare size={24} color="black" strokeWidth={1}/></div>
          <div className='text'>การติดตาม</div>
        </a>
      </div>
    </section>
  )
}

export default Sidebar