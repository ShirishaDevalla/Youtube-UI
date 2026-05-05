import More from '../assets/images/More.png'
import Profile from '../assets/images/Profile.png'
import Notification from '../assets/images/Notification.png'
import DirectNormal from '../assets/images/DirectNormal.png'
import Graph from '../assets/images/Graph.png'
import MaskGroup from '../assets/images/MaskGroup.png'

const RightContent = () => {
  return (
    <div className="left-0 top-0 h-screen w-75 bg-gray-200 flex flex-col justify-between p-5">

      <div>

        <div className="mb-2 flex flex-row justify-between">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Your Profile</h2>
          <img className='h-6 w-6' src={More} alt="more" />
        </div>

        <div>
          <div className='flex align-center justify-center'>
            <img src={Profile} alt="" />
          </div>

          <div className='flex align-center justify-center gap-2'>
            <img src={Notification} alt="" />
            <img src={DirectNormal} alt="" />
            <img src={DirectNormal} alt="" />
          </div>
        </div>

        <div className='m-2 p-2'>
          <img src={Graph} alt="" />
        </div>

        <div className='mb-10'>
          <h2 className="text-sm font-semibold text-gray-900">Your Mentors</h2>

          <div className='flex flex-col gap-4 mt-4'>

            <div className="flex items-center gap-3">
              <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h1 className="text-sm font-medium">Prasanth</h1>
                <p className="text-xs text-gray-500">Software Developer</p>
              </div>
              <div className='px-3 mr-0 flex justify-end'><button className='bg-blue-600 rounded-2xl p-1'>Follow</button></div>
            </div>

            <div className="flex items-center gap-3">
              <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h1 className="text-sm font-medium">Prasanth</h1>
                <p className="text-xs text-gray-500">Software Developer</p>
              </div>
              <div className='px-3 mr-0 flex justify-end'><button className='bg-blue-600 rounded-2xl p-1'>Follow</button></div>
            </div>

            <div className="flex items-center gap-3">
              <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h1 className="text-sm font-medium">Prasanth</h1>
                <p className="text-xs text-gray-500">Software Developer</p>
              </div>
              <div className='px-3 mr-0 flex justify-end'><button className='bg-blue-600 rounded-2xl p-1'>Follow</button></div>
            </div>

          </div>
        </div>

        <div>
          <button className='bg-blue-600 rounded-2xl p-1 w-60'>See All</button>
        </div>


      </div>
    </div>
  )
}

export default RightContent