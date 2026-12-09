
import Search from '../Search.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import { createTableBooking } from '../../API/tableBooking.js';
import { getTables } from '../../redux/slicer/tableSlicer.js';
import { fetchTables } from '../../API/tables.js';
import Table from '../Table.jsx';
import toast, { Toaster } from 'react-hot-toast';

function Tables() {

    const dispatch = useDispatch();

    const tables = useSelector(state => state.tables.table);

    async function loadData() {
        try {
            const data = await fetchTables();
            dispatch(getTables(data));
        } catch (e) {
            console.log(`error in loadtables ${e.message}`);
        }
    }

    useEffect(() => {
        loadData();
    }, [dispatch]);

    const initialValues = {
        customerName: '',
        mobileNumber: '',
        date: '',
        startingTime: '',
        endingTime: '',
        guest: '',
        tableNo: '',
        status: ''
    };

    const [customerInfo, setCustomerInfo] = useState(initialValues);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCustomerInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await createTableBooking(customerInfo);

            toast.success('Table booked successfully!');

            setCustomerInfo(initialValues);

        } catch (e) {
            console.log(`Booking error: ${e.message}`);
            toast.error('Unable to book table');
        }
    }

    return (
        <div className="min-h-screen w-full bg-gray-50 p-3 sm:p-4">

            <Toaster position="top-right" />

            {/* Search */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 mb-5">
                <Search />
            </div>

            {/* Page Header */}
            <div className="mb-6">
                <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                        <i className="ri-calendar-event-line text-2xl text-amber-600"></i>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Table Booking
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Reserve your table and enjoy a great dining experience!
                        </p>
                    </div>

                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* Booking Form */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                    <div className="flex items-center gap-3 mb-6">

                        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                            <i className="ri-edit-box-line text-xl text-amber-600"></i>
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-800">
                                Reservation Details
                            </h2>

                            <p className="text-xs text-gray-500">
                                Fill in the details to book a table
                            </p>
                        </div>

                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                        {/* Customer Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Customer Name
                            </label>

                            <div className="relative">
                                <i className="ri-user-line absolute left-3 top-3 text-gray-400"></i>

                                <input
                                    type="text"
                                    name="customerName"
                                    value={customerInfo.customerName}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter customer name"
                                    className="w-full h-11 border border-gray-200 rounded-lg pl-10 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                />
                            </div>
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Phone Number
                            </label>

                            <div className="relative">
                                <i className="ri-phone-line absolute left-3 top-3 text-gray-400"></i>

                                <input
                                    type="tel"
                                    name="mobileNumber"
                                    value={customerInfo.mobileNumber}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter phone number"
                                    className="w-full h-11 border border-gray-200 rounded-lg pl-10 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                />
                            </div>
                        </div>

                        {/* Date */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Booking Date
                            </label>

                            <div className="relative">
                                <i className="ri-calendar-line absolute left-3 top-3 text-gray-400 pointer-events-none"></i>

                                <input
                                    type="date"
                                    name="date"
                                    value={customerInfo.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full h-11 border border-gray-200 rounded-lg pl-10 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                />
                            </div>
                        </div>

                        {/* Time */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Starting Time
                                </label>

                                <input
                                    type="time"
                                    name="startingTime"
                                    value={customerInfo.startingTime}
                                    onChange={handleChange}
                                    required
                                    className="w-full h-11 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Ending Time
                                </label>

                                <input
                                    type="time"
                                    name="endingTime"
                                    value={customerInfo.endingTime}
                                    onChange={handleChange}
                                    required
                                    className="w-full h-11 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                />
                            </div>

                        </div>

                        {/* Guests and Table */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Number of Guests
                                </label>

                                <div className="relative">
                                    <i className="ri-group-line absolute left-3 top-3 text-gray-400"></i>

                                    <input
                                        type="number"
                                        name="guest"
                                        value={customerInfo.guest}
                                        onChange={handleChange}
                                        required
                                        min="1"
                                        placeholder="Enter guests"
                                        className="w-full h-11 border border-gray-200 rounded-lg pl-10 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Table Preference
                                </label>

                                <select
                                    name="tableNo"
                                    value={customerInfo.tableNo}
                                    onChange={handleChange}
                                    required
                                    className="w-full h-11 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-white"
                                >
                                    <option value="">Select Table</option>

                                    {tables?.map((t, index) => (
                                        <option key={index} value={t.tableNo}>
                                            {t.tableNo}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {/* Booking Status */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                Booking Status
                            </label>

                            <select
                                name="status"
                                value={customerInfo.status}
                                onChange={handleChange}
                                required
                                className="w-full h-11 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-white"
                            >
                                <option value="">Select Status</option>

                                {["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"].map((status, index) => (
                                    <option key={index} value={status}>
                                        {status}
                                    </option>
                                ))}

                            </select>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-3">

                            <button
                                type="button"
                                onClick={() => setCustomerInfo(initialValues)}
                                className="flex-1 h-11 border border-gray-200 rounded-lg text-gray-600 font-semibold hover:bg-gray-50 transition cursor-pointer"
                            >
                                Clear
                            </button>

                            <button
                                type="submit"
                                className="flex-[2] h-11 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition cursor-pointer"
                            >
                                <i className="ri-calendar-check-line text-lg"></i>
                                Book Table
                            </button>

                        </div>

                    </form>

                </div>

                {/* Available Tables */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                    <div className="flex items-center justify-between mb-5">

                        <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                                <i className="ri-layout-grid-line text-xl text-amber-600"></i>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    Available Tables
                                </h2>

                                <p className="text-xs text-gray-500">
                                    Restaurant table overview
                                </p>
                            </div>

                        </div>

                        <span className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                            {tables?.length || 0} Tables
                        </span>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {tables?.length > 0 ? (

                            tables.map((items, index) => (

                                <div
                                    key={index}
                                    className="border border-gray-100 rounded-xl p-3 hover:border-amber-400 hover:shadow-sm transition"
                                >
                                    <Table tableNo={items.tableNo} />
                                </div>

                            ))

                        ) : (

                            <div className="col-span-full min-h-[250px] flex flex-col items-center justify-center">

                                <i className="ri-restaurant-line text-5xl text-gray-300"></i>

                                <p className="font-semibold text-gray-600 mt-3">
                                    No Tables Found
                                </p>

                                <p className="text-sm text-gray-400 mt-1">
                                    Please add restaurant tables first
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Tables;
