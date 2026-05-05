import Search from '../assets/images/Search.png'
import Filter from '../assets/images/Filter.png'
import Container from '../assets/images/Container.png'
import Notification from '../assets/images/Notification.png'
import More from '../assets/images/More.png'
import LeftArrow from '../assets/images/LeftArrow.png'
import RightArrow from '../assets/images/RightArrow.png'
import Card1 from '../assets/images/Card1.png'
import Card2 from '../assets/images/Card2.png'
import Card3 from '../assets/images/Card3.png'
import Progress from '../assets/images/Progress.png'
import MaskGroup from '../assets/images/MaskGroup.png'

const MainComponet = () => {
  return (
    <div className="h-screen w-[870px] shadow-md flex flex-center p-5">
      <div>

        <div className='flex m-1'>
          <img className='m-1' src={Search} alt="" />
          <input className='w-200 border rounded-2xl' type="text" placeholder='Search your course here....' />
          <img src={Filter} alt="" />
        </div>

        <div className='mt-6'>
          <img className='w-200 h-40' src={Container} alt="" />
        </div>

        <div className='mt-4 flex'>
          <div className='flex shadow ronded w-62 m-2'>
            <img className='bg-blue-400 w-6 h-8 rounded-2xl p-2 mt-1' src={Notification} alt="" />
            <div>
              <p>2/5 Watched</p>
              <p className='text-blue-500 font-bold'>Product Design</p>
            </div>
            <img src={More} alt="" />
          </div>
          <div className='flex shadow ronded w-62 m-2'>
            <img className='bg-blue-400 w-6 h-8 rounded-2xl p-2 mt-1' src={Notification} alt="" />
            <div>
              <p>2/5 Watched</p>
              <p className='text-blue-500 font-bold'>Product Design</p>
            </div>
            <img src={More} alt="" />
          </div>
          <div className='flex shadow ronded w-62 m-2'>
            <img className='bg-blue-400 w-6 h-8 rounded-2xl p-2 mt-1' src={Notification} alt="" />
            <div>
              <p>2/5 Watched</p>
              <p className='text-blue-500 font-bold'>Product Design</p>
            </div>
            <img src={More} alt="" />
          </div>
        </div>

        <div>
          <div className='flex gap-150'>
            <h1 className='font-bold'>Continue Watching</h1>
            <div className='flex gap-1'>
              <img src={LeftArrow} alt="" />
              <img src={RightArrow} alt="" />
            </div>
          </div>

          <div className='flex gap-9'>
            <div className='mt-1 shadow rounded-2xl-2xl w-60'>
              <img src={Card1} alt="" />
              <button className='bg-blue-400 rounded-2xl p-1 mt-1'>Frontend</button>
              <p>Beginners Guide to becoming <br />
                a professional frontend developer</p>
              <img src={Progress} alt="" />
              <div className='flex mt-1 gap-3'>
                <img src={MaskGroup} alt="" />
                <div className='flex flex-col'>
                  <p>Prashanth</p>
                  <p>Software Developer</p>
                </div>
              </div>
            </div>
            <div className='mt-1 shadow rounded-2xl-2xl w-60'>
              <img src={Card2} alt="" />
              <button className='bg-blue-400 rounded-2xl p-1 mt-1'>Frontend</button>
              <p>Beginners Guide to becoming <br />
                a professional frontend developer</p>
              <img src={Progress} alt="" />
              <div className='flex mt-1 gap-3'>
                <img src={MaskGroup} alt="" />
                <div className='flex flex-col'>
                  <p>Prashanth</p>
                  <p>Software Developer</p>
                </div>
              </div>
            </div>
            <div className='mt-1 shadow rounded-2xl-2xl w-60'>
              <img src={Card3} alt="" />
              <button className='bg-blue-400 rounded-2xl p-1 mt-1'>Frontend</button>
              <p>Beginners Guide to becoming <br />
                a professional frontend developer</p>
              <img src={Progress} alt="" />
              <div className='flex mt-1 gap-3'>
                <img src={MaskGroup} alt="" />
                <div className='flex flex-col'>
                  <p>Prashanth</p>
                  <p>Software Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='flex mt-2'>
          <div>
            <div className="flex justify-end items-end gap-140">
              <h1 className="font-bold">Your Mentors</h1>
              <p>See All</p>
            </div>
            <div className='flex gap-25 '>
              <p>instructor name & date</p>
              <p>COURSE TYPE</p>
              <p>COURSE TITLE</p>
              <p>ACTIONS</p>
            </div>
            <div className='flex mt-1 gap-13'>
              <img src={MaskGroup} alt="" />
              <div className='flex flex-col'>
                <p>Prashanth</p>
                <p>Software Developer</p>
              </div>
              
              <button className='bg-blue-400 rounded-2xl p-1 mt-1'>Frontend</button>
              <p>Understanding Concept of React</p>
              <button className='bg-blue-200 rounded-2xl p-1 mt-1'>Show Details</button>
            </div>
            

          </div>
        </div>


      </div>
    </div>
  )
}

export default MainComponet