import Logo from '../assets/images/Logo.png'
import Home from '../assets/images/Home.png'
import Inbox from '../assets/images/Inbox.png'
import Lesson from '../assets/images/Lesson.png'
import Task from '../assets/images/Task.png'
import Group from '../assets/images/Group.png'
import MaskGroup from '../assets/images/MaskGroup.png'
import Settings from '../assets/images/Settings.png'
import Logout from '../assets/images/Logout.png'

function Sidebar() {

    const Menu = [
        { id: 1, img: Home, name: 'Dashboard' },
        { id: 2, img: Inbox, name: 'Inbox' },
        { id: 3, img: Lesson, name: 'Lesson' },
        { id: 4, img: Task, name: 'Task' },
        { id: 5, img: Group, name: 'Group' }
    ]

    const SettingMenu = [
        { id: 1, img: Settings, name: 'Settings' },
        { id: 2, img: Logout, name: 'Logout' }
    ]

    return (
        <div className="left-0 top-0 h-screen w-76 bg-gray-200 flex flex-col justify-between p-5">


            <div>


                <div className="flex items-center gap-2 mb-8">
                    <img src={Logo} alt="logo" className="w-8 h-8" />
                    <h1 className="text-lg text-blue-700 font-bold">Course</h1>
                </div>


                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-900 mb-3">Overview</h2>

                    <div className="flex flex-col gap-3">
                        {Menu.map((item) => (
                            <div key={item.id} className="flex items-center gap-3">
                                <img src={item.img} alt="" className="w-5 h-5" />
                                <p className="text-gray-700 text-sm">{item.name}</p>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="mb-25">
                    <h2 className="text-sm font-semibold text-gray-900">Friends</h2>

                    <div className='flex flex-col gap-4 mt-4'>

                        <div className="flex items-center gap-3">
                            <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
                            <div>
                                <h1 className="text-sm font-medium">Prasanth</h1>
                                <p className="text-xs text-gray-500">Software Developer</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
                            <div>
                                <h1 className="text-sm font-medium">Prasanth</h1>
                                <p className="text-xs text-gray-500">Software Developer</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <img src={MaskGroup} alt="" className="w-10 h-10 rounded-full" />
                            <div>
                                <h1 className="text-sm font-medium">Prasanth</h1>
                                <p className="text-xs text-gray-500">Software Developer</p>
                            </div>
                        </div>

                    </div>
                </div>




                <div>
                    <h2 className="text-sm font-semibold text-gray-900 mb-3">Settings</h2>

                    <div className="flex flex-col gap-3">
                        {SettingMenu.map((item) => (
                            <div key={item.id} className="flex items-center gap-3">
                                <img src={item.img} alt="" className="w-5 h-5" />
                                <p className="text-gray-700 text-sm">{item.name}</p>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </div>
    )
}

export default Sidebar