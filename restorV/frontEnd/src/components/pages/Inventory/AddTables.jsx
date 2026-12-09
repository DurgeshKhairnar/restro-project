
import { addTables, getTables } from '../../../redux/slicer/tableSlicer.js';
import { fetchTables, postTables } from '../../../API/tables.js';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import Table from '../../Table.jsx';

function AddTables() {
    const dispatch = useDispatch();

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

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full p-4">

            {/* Add Table Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <div className="mb-7">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
                            <i className="ri-add-box-line text-2xl text-amber-600"></i>
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                Add New Table
                            </h1>
                            <p className="text-sm text-gray-500">
                                Create and configure restaurant tables
                            </p>
                        </div>
                    </div>
                </div>

                <Tableform />

            </div>

            {/* View Tables */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <Tables />

            </div>

        </div>
    );
}

function Tableform() {

    const dispatch = useDispatch();

    const [tableNo, setTableNo] = useState('');
    const [seats, setSeats] = useState(0);
    const [status, setStatus] = useState('');

    async function addMyTable(tableData) {
        await postTables(tableData);
    }

    function handleSubmit(e) {
        e.preventDefault();

        const tables = {
            tableNo: tableNo,
            seats: seats,
            status: status
        };

        dispatch(addTables(tables));
        addMyTable(tables);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
        >

            {/* Table Number */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Table Number
                </label>

                <div className="relative">
                    <i className="ri-hashtag absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                    <input
                        type="text"
                        value={tableNo}
                        onChange={(e) => setTableNo(e.target.value)}
                        placeholder="Enter table number"
                        className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                    />
                </div>
            </div>

            {/* Seats */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Seats
                </label>

                <div className="relative">
                    <i className="ri-group-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                    <input
                        type="number"
                        value={seats}
                        onChange={(e) => setSeats(e.target.value)}
                        placeholder="Enter number of seats"
                        className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                    />
                </div>
            </div>

            {/* Status */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Table Status
                </label>

                <div className="relative">
                    <i className="ri-checkbox-circle-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition text-gray-700"
                    >
                        <option value="">Select status</option>
                        <option value="AVAILABLE">AVAILABLE</option>
                        <option value="BOOKED">BOOKED</option>
                    </select>
                </div>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="w-full h-12 mt-2 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-semibold flex items-center justify-center gap-2 shadow-md shadow-amber-100 transition-all cursor-pointer"
            >
                <i className="ri-add-line text-xl"></i>
                Add Table
            </button>

        </form>
    );
}

function Tables() {

    const tables = useSelector(state => state.tables.table);

    return (
        <div className="flex flex-col h-full">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Restaurant Tables
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your restaurant seating
                    </p>
                </div>

                <div className="flex items-center justify-center min-w-12 h-12 px-3 rounded-xl bg-amber-100 text-amber-700 font-bold text-lg">
                    {tables.length}
                </div>

            </div>

            {/* Table List */}
            <div className="flex flex-wrap gap-4 p-2">

                {tables?.map((items, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-gray-100 bg-gray-50 p-2 hover:shadow-md hover:border-amber-200 transition-all"
                    >
                        <Table tableNo={items.tableNo} />
                    </div>
                ))}

                {tables.length === 0 && (
                    <div className="w-full min-h-64 flex flex-col items-center justify-center text-center">

                        <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                            <i className="ri-layout-grid-line text-4xl text-amber-500"></i>
                        </div>

                        <h2 className="text-lg font-semibold text-gray-700">
                            No Tables Available
                        </h2>

                        <p className="text-sm text-gray-400 mt-1">
                            Add your first restaurant table to get started.
                        </p>

                    </div>
                )}

            </div>

        </div>
    );
}

export default AddTables;
