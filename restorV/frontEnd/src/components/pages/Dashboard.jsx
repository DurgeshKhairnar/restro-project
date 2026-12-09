
import Search from '../Search.jsx';
import { useState, useEffect } from 'react';
import { getProducts } from '../../API/product.js';
import { fetchCategory } from '../../API/category.js';
import Category from '../Category.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { getProduct } from '../../redux/slicer/itemsSlicer.js';
import { getCategory } from '../../redux/slicer/categorySlicer.js';
import Carts from '../Carts.jsx';
import {
    addItem,
    incrementItem,
    decrementItem
} from '../../redux/slicer/cartSlicer.js';
import { useLocation } from 'react-router-dom';
import empty_items from '../../assets/empty_items.png';

function Dashboard() {

    const location = useLocation();

    const { isEdited, orderId } = location.state || {
        isEdited: false,
        orderId: undefined
    };

    const products = useSelector(state => state.items.product);
    const carts = useSelector(state => state.carts.cart);

    const dispatch = useDispatch();

    useEffect(() => {
        async function load() {
            if (location.state) {
                window.history.replaceState({}, document.title);
            }

            const data = await getProducts();
            const categoryData = await fetchCategory();

            dispatch(getProduct(data.data));
            dispatch(getCategory(categoryData));
        }

        load();
    }, []);

    const [addPop, setPop] = useState(false);

    function increment(id) {
        dispatch(incrementItem(id));
    }

    function decrement(id) {
        dispatch(decrementItem(id));
    }

    function addItems(item) {
        dispatch(addItem(item));
    }

    return (
        <div className="min-h-screen w-full bg-gray-50 p-3 relative">

            <div className="flex flex-col xl:flex-row gap-5 w-full">

                {/* Product Section */}
                <div className="flex flex-col flex-1 min-w-0 gap-5">

                    {/* Search Section */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                        <Search />
                    </div>

                    {/* Category Section */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center">
                                <i className="ri-apps-2-line text-xl text-amber-600"></i>
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-800">
                                    Categories
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Explore food categories
                                </p>
                            </div>
                        </div>

                        <Category />
                    </div>

                    {/* Products Section */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">

                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                                    <i className="ri-restaurant-2-line text-xl text-amber-600"></i>
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">
                                        Food Items
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Select items and add them to your dish
                                    </p>
                                </div>
                            </div>

                            <span className="bg-amber-100 text-amber-700 text-sm font-semibold px-3 py-1.5 rounded-full">
                                {products?.length || 0} Items
                            </span>
                        </div>

                        {/* Product List */}
                        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 2xl:grid-cols-4 gap-4">

                            {products?.length > 0 ? (

                                products.map((itm, idx) => {

                                    const isCart = carts?.find(
                                        item => item._id === itm._id
                                    );

                                    return (
                                        <div
                                            key={idx}
                                            className="group flex flex-col bg-white rounded-2xl border border-gray-200 p-3 hover:border-amber-400 hover:shadow-md transition duration-200"
                                        >

                                            {/* Product Image */}
                                            <div className="w-full h-36 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden mb-3">
                                                <img
                                                    src={itm.productImage}
                                                    alt={itm.productName}
                                                    className="object-contain w-full h-full p-2 group-hover:scale-105 transition duration-300"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1">
                                                <p className="font-bold text-gray-800 text-sm line-clamp-2 min-h-10">
                                                    {itm.productName}
                                                </p>

                                                <p className="font-bold text-amber-600 text-base mt-2">
                                                    ₹{itm.price}
                                                </p>
                                            </div>

                                            {/* Cart Actions */}
                                            <div className="mt-4">

                                                {isCart ? (

                                                    <div className="w-full flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl p-1">

                                                        <button
                                                            className="w-9 h-9 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-lg cursor-pointer transition"
                                                            onClick={() => increment(itm._id)}
                                                        >
                                                            +
                                                        </button>

                                                        <span className="font-bold text-gray-800">
                                                            {isCart.count}
                                                        </span>

                                                        <button
                                                            className="w-9 h-9 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-lg cursor-pointer transition"
                                                            onClick={() => decrement(itm._id)}
                                                        >
                                                            -
                                                        </button>

                                                    </div>

                                                ) : (

                                                    <button
                                                        className="w-full flex items-center justify-center gap-2 bg-amber-100 hover:bg-amber-500 hover:text-white text-amber-700 font-semibold text-sm py-2.5 rounded-xl transition duration-200 cursor-pointer"
                                                        onClick={() => addItems(itm)}
                                                    >
                                                        <i className="ri-add-line text-lg"></i>
                                                        ADD to Dish
                                                    </button>

                                                )}

                                            </div>

                                        </div>
                                    );

                                })

                            ) : (

                                emptyListIcon()

                            )}

                        </div>
                    </div>

                </div>

                {/* Cart Section */}
                <div className="w-full xl:w-[380px] 2xl:w-[420px] shrink-0">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 xl:sticky xl:top-4">
                        <Carts isEdited={isEdited} orderId={orderId} />
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;


// Empty Product List UI
function emptyListIcon() {

    return (
        <div className="col-span-full w-full min-h-[350px] flex flex-col items-center justify-center">

            <img
                src={empty_items}
                alt="Empty items"
                className="object-contain h-36 w-36"
            />

            <p className="font-bold text-gray-600 mt-3">
                Empty Items List
            </p>

            <p className="text-sm text-gray-400 mt-1">
                No food items available right now
            </p>

        </div>
    );
}
