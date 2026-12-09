
import { useNavigate } from 'react-router-dom';

function Setting() {
    const navigate = useNavigate();

    return (
        <div className="w-full min-h-screen p-4 bg-gray-50">

            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Settings
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Manage your account settings
                </p>
            </div>

            {/* Settings Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-3xl">

                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                        <i className="ri-settings-3-line text-2xl text-amber-600"></i>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            Account Settings
                        </h2>
                        <p className="text-sm text-gray-500">
                            Manage your account and session
                        </p>
                    </div>
                </div>

                {/* Logout Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-100 rounded-xl p-4">

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                            <i className="ri-logout-box-r-line text-xl text-red-500"></i>
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-800">
                                Log Out
                            </h3>
                            <p className="text-sm text-gray-500">
                                Sign out from your account
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-lg transition duration-200 cursor-pointer"
                    >
                        <i className="ri-logout-box-line"></i>
                        Log Out
                    </button>

                </div>
            </div>
        </div>
    );
}

export default Setting;