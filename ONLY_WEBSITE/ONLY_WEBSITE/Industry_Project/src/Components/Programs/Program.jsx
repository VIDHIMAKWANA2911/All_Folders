import React from 'react'
import './Program.css'
import program_1 from '../../assets/Program-1.png'
import program_2 from '../../assets/Program-2.png'
import program_3 from '../../assets/Program-3.png'



function Program() {
  return (
    <div className='programs container'>
        <div className="program">
            <img src={program_1} alt="" />
            <div className="caption">
                <p>Operations Head</p>
            </div>
        </div>
         <div className="program">
            <img src={program_2} alt="" />
             <div className="caption">
                <p>Production Manager</p>
            </div>
        </div>
         <div className="program">
            <img src={program_3} alt="" />
             <div className="caption">
                <p>Project Coordinator</p>
            </div>
        </div>

    </div>
  )
}

export default Program