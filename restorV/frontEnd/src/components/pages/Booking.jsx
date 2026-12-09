
import { useEffect } from 'react';
import { getBooking } from '../../redux/slicer/bookingSlicer.js';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookings } from '../../API/tableBooking.js';

function Booking() {

    const bookings = useSelector(state => state.bookings.booking);
    const dispatch = useDispatch();

    async function loadData() {
        const response = await fetchBookings();
        dispatch(getBooking(response.data));
    }

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="min-h-screen w-full bg-gray-50 p-4">

            {/* Page Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                        <i className="ri-calendar-check-line text-2xl text-amber-600"></i>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Table Bookings
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Manage and view all table reservations
                        </p>
                    </div>
                </div>
            </div>

            {/* Booking List Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                {/* Booking Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">

                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            All Reservations
                        </h2>
                        <p className="text-sm text-gray-500">
                            View customer booking details
                        </p>
                    </div>

                    <span className="w-fit bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-2 rounded-full">
                        {bookings?.length || 0} Bookings
                    </span>

                </div>

                {/* Filters UI */}
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-5">

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                                From Date
                            </label>
                            <input
                                type="date"
                                className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                                To Date
                            </label>
                            <input
                                type="date"
                                className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Booking Status
                            </label>
                            <select className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-white">
                                <option>All Status</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Table
                            </label>
                            <select className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-white">
                                <option>All Tables</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Booking Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1000px] text-left">

                        <thead>
                            <tr className="bg-amber-50 text-gray-700 text-sm">
                                <th className="px-4 py-4 rounded-l-lg font-semibold">#</th>
                                <th className="px-4 py-4 font-semibold">Customer</th>
                                <th className="px-4 py-4 font-semibold">Phone</th>
                                <th className="px-4 py-4 font-semibold">Table</th>
                                <th className="px-4 py-4 font-semibold">Date</th>
                                <th className="px-4 py-4 font-semibold">Time</th>
                                <th className="px-4 py-4 font-semibold">Guests</th>
                                <th className="px-4 py-4 font-semibold">Status</th>
                                {/* <th className="px-4 py-4 rounded-r-lg font-semibold">Action</th> */}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {bookings?.length > 0 ? (

                                bookings.map((booking, index) => (

                                    <tr
                                        key={index}
                                        className="hover:bg-amber-50/40 transition duration-200 text-sm"
                                    >

                                        <td className="px-4 py-4 text-gray-500">
                                            {index + 1}
                                        </td>

                                        <td className="px-4 py-4 font-semibold text-gray-800">
                                            {booking.customerName}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {booking.mobileNumber}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg font-semibold">
                                                {booking.tableNo}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {booking.date}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600 whitespace-nowrap">
                                            {booking.startingTime} - {booking.endingTime}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <i className="ri-group-line text-gray-400"></i>
                                                {booking.guest}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {booking.status}
                                            </span>
                                        </td>

                                        {/* <td className="px-4 py-4">
                                            <button
                                                className="w-9 h-9 rounded-lg bg-amber-100 hover:bg-amber-500 hover:text-white text-amber-600 transition cursor-pointer"
                                                title="Edit Booking"
                                            >
                                                <i className="ri-pencil-line text-lg"></i>
                                            </button>
                                        </td> */}

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="9" className="py-16 text-center">
                                        <div className="flex flex-col items-center">
                                            <i className="ri-calendar-close-line text-5xl text-gray-300"></i>

                                            <p className="font-semibold text-gray-600 mt-3">
                                                No Bookings Found
                                            </p>

                                            <p className="text-sm text-gray-400 mt-1">
                                                There are no table reservations available
                                            </p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Booking;
