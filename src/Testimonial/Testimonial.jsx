import { useState } from 'react'
import './Testimonial.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='container'>
        <div className="box1">
          <div className='sub-card1'>
            <div>
              <div className='card1'>
                <p>I have been solving all the project ideas on roadmap.sh and i am surprised haw far i have come from where i started.</p>
                <p>Highly recommended</p>

              </div>
            </div>
            <div>
              <div className='profile'>
                <img src="drhanif.webp" alt=""></img>
              </div>
              <div className='card3'>
                <p>Artem Jones</p>

                <span className='subTitle'>Jounior Frontend Developer</span>
              </div>
            </div>
          </div>
          <div className='card2'>
            <p>since starting my career in 2021, I have only followed one resourse ,roadmap.sh, it truly helped me go from 0 to having a job and
              charding the financial trajectary of my family</p>
            <div className='profile'>
              <img src="drhanif.webp" alt=""></img>
            </div>
            <div className='card3'>
              <p>Artem Jones</p>

              <span className='subTitle'>Jounior Frontend Developer</span>
            </div>
          </div>
        </div>


        <div className="box2">
          <div className='profile2'>
            <div className="imageDiv">
              <img src="images  111.jpeg" alt=""></img>
            </div>
          </div>
          <div className='card4'>
            <div className='stars'>⭐⭐⭐⭐⭐</div>
            <h3>Jackie Mackle</h3>
            <span>Engineering Manager</span>
            <p>I fine myself recommendeding roadmap.sh to all the internees or junior developers. it,s a great  way to skill up to grow in your careerl.</p>
          </div>
        </div>

        <div className="box3">
          <div className='card5'>
            <p>roadmap.sh is an incredible resourse. i was fortunate to discover it during my university days in 2008. Back then, it was just a single repository with three images. it,s amazing to see how much impact it has had on millions of lives since then.</p>
            <div className='buttom-profile5'>
              <img src="drhanif.webp" alt=""></img>
              <h3>Artem Jones</h3>
            </div>
          </div>
        </div>
      </div>


    </>
  )
}

export default App
