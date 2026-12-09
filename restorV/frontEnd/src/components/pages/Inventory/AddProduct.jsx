import { useState, useEffect } from 'react';
import {
    postProducts,
    getProducts,
    putProduct,
    deleteProduct
} from '../../../API/product.js';

import { useDispatch, useSelector } from 'react-redux';

import {
    addItems,
    getProduct,
    updateProduct
} from '../../../redux/slicer/itemsSlicer.js';

import {
    getCategory
} from '../../../redux/slicer/categorySlicer.js';

import {
    postCategory,
    fetchCategory
} from '../../../API/category.js';

import toast, { Toaster } from 'react-hot-toast';


function AddProduct() {

    const dispatch = useDispatch();

    const products = useSelector(state => state.items.product);
    const category = useSelector(state => state.categorys.category);

    async function loadData() {
        try {
            const data = await getProducts();
            const categoryData = await fetchCategory();

            dispatch(getProduct(data.data));
            dispatch(getCategory(categoryData));

        } catch (e) {
            console.log(`error ${e.message}`);
        }
    }

    useEffect(() => {
        loadData();
    }, [dispatch]);


    const [productValues, addValues] = useState({
        productImage: '',
        productName: '',
        categoryName: '',
        price: '',
    });

    const [updateToggle, setUpdateToggle] = useState(false);
    const [id, setId] = useState(0);


    function handleValues(e) {
        const { name, value } = e.target;

        addValues(prev => ({
            ...prev,
            [name]: value
        }));
    }


    async function handleSubmit(e) {
        e.preventDefault();

        console.log(productValues.productImage);
        console.log(productValues.productName);
        console.log(productValues.categoryName);
        console.log(productValues.price);

        if (
            !productValues.productImage ||
            !productValues.productName ||
            !productValues.categoryName ||
            !productValues.price
        ) {
            alert('Plz all values');
            return;
        }

        const products = {
            productImage: productValues.productImage,
            productName: productValues.productName,
            categoryName: productValues.categoryName,
            price: productValues.price
        };

        console.log(updateToggle);

        if (updateToggle) {
            try {
                dispatch(updateProduct(products));

                const product = await putProduct(products, id);

                console.log(`product message == ${product.message}`);

                toast.success(product.message);

                loadData();

            } catch (e) {
                toast.error(e.message);
            }

        } else {
            try {
                dispatch(addItems(products));

                const product = await postProducts(products);

                console.log(`product message == ${product.message}`);

                toast.success(product.message);

            } catch (e) {
                toast.error(e.message);
            }
        }

        addValues({
            productImage: '',
            productName: '',
            categoryName: '',
            price: ''
        });

        setUpdateToggle(false);
    }


    function editProduct(items) {

        setId(items._id);
        setUpdateToggle(true);

        addValues({
            productImage: items.productImage,
            productName: items.productName,
            categoryName: items.categoryName,
            price: items.price
        });
    }


    async function removeProduct(id) {

        console.log(id);

        await deleteProduct(id);

        loadData();

        toast.success('Product delete Successfully');
    }


    return (

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full p-4">

            <Toaster position="top-right" />


            {/* Add Product Form */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <div className="mb-7">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
                            <i className="ri-shopping-bag-3-line text-2xl text-amber-600"></i>
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                {updateToggle ? 'Update Product' : 'Add New Product'}
                            </h1>

                            <p className="text-sm text-gray-500">
                                Manage your restaurant inventory
                            </p>
                        </div>

                    </div>

                </div>


                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                >

                    {/* Product Image */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Product Image URL
                        </label>

                        <div className="relative">

                            <i className="ri-image-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                            <input
                                name="productImage"
                                value={productValues.productImage}
                                onChange={handleValues}
                                placeholder="Paste your image address"
                                className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                            />

                        </div>

                        {productValues.productImage && (
                            <div className="mt-3 flex items-center gap-3">

                                <img
                                    src={productValues.productImage}
                                    alt="Product preview"
                                    className="w-16 h-16 object-cover rounded-xl border border-gray-200"
                                />

                                <p className="text-xs text-gray-400">
                                    Product image preview
                                </p>

                            </div>
                        )}

                    </div>


                    {/* Product Category */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Product Category
                        </label>

                        <div className="relative">

                            <i className="ri-list-check-2 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                            <select
                                name="categoryName"
                                value={productValues.categoryName}
                                onChange={handleValues}
                                className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition text-gray-700"
                            >

                                <option value="">Select Category</option>

                                {
                                    category?.map((category, index) => (
                                        <option
                                            key={index}
                                            value={category.categoryName}
                                        >
                                            {category.categoryName}
                                        </option>
                                    ))
                                }

                            </select>

                        </div>

                    </div>


                    {/* Product Name */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Product Name
                        </label>

                        <div className="relative">

                            <i className="ri-restaurant-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                            <input
                                name="productName"
                                value={productValues.productName}
                                onChange={handleValues}
                                placeholder="Enter product name"
                                className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                            />

                        </div>

                    </div>


                    {/* Product Price */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Product Price
                        </label>

                        <div className="relative">

                            <i className="ri-money-rupee-circle-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                            <input
                                type="number"
                                name="price"
                                value={productValues.price}
                                onChange={handleValues}
                                placeholder="Enter product price"
                                className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                            />

                        </div>

                    </div>


                    {/* Submit Button */}

                    <button
                        type="submit"
                        className="w-full h-12 mt-2 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-semibold flex items-center justify-center gap-2 shadow-md shadow-amber-100 transition-all cursor-pointer"
                    >

                        <i className={`text-xl ${updateToggle ? 'ri-edit-line' : 'ri-add-line'}`}></i>

                        {updateToggle ? 'Update Product' : 'Add Product'}

                    </button>


                </form>

            </div>



            {/* Product List */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                {/* Header */}

                <div className="flex items-center justify-between mb-6">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">
                            Product Inventory
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Manage your restaurant products
                        </p>

                    </div>


                    <div className="flex items-center gap-2">

                        <div className="min-w-12 h-12 px-3 rounded-xl bg-amber-100 text-amber-700 font-bold text-lg flex items-center justify-center">
                            {products.length}
                        </div>

                    </div>

                </div>


                {/* Product List */}

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[550px] text-left">

                        <thead>

                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">

                                <th className="p-3 rounded-l-xl">#</th>

                                <th className="p-3">Product</th>

                                <th className="p-3">Category</th>

                                <th className="p-3">Price</th>

                                <th className="p-3 rounded-r-xl text-center">Action</th>

                            </tr>

                        </thead>


                        <tbody>

                            {
                                products?.map((items, index) => (

                                    <tr
                                        key={index}
                                        className="border-b border-gray-100 hover:bg-amber-50/40 transition"
                                    >

                                        <td className="p-3 text-sm text-gray-500">
                                            {index + 1}
                                        </td>


                                        {/* Product Image and Name */}

                                        <td className="p-3">

                                            <div className="flex items-center gap-3">

                                                <img
                                                    className="w-11 h-11 object-cover rounded-xl border border-gray-100"
                                                    src={items.productImage}
                                                    alt={items.productName}
                                                />

                                                <span className="font-semibold text-sm text-gray-700">
                                                    {items.productName}
                                                </span>

                                            </div>

                                        </td>


                                        <td className="p-3">

                                            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                                                {items.categoryName}
                                            </span>

                                        </td>


                                        <td className="p-3">

                                            <span className="font-bold text-gray-800">
                                                ₹{items.price}
                                            </span>

                                        </td>


                                        {/* Actions */}

                                        <td className="p-3">

                                            <div className="flex justify-center items-center gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() => removeProduct(items._id)}
                                                    className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition cursor-pointer"
                                                    title="Delete Product"
                                                >
                                                    <i className="ri-delete-bin-7-line text-lg"></i>
                                                </button>


                                                <button
                                                    type="button"
                                                    onClick={() => editProduct(items)}
                                                    className="w-9 h-9 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-500 flex items-center justify-center transition cursor-pointer"
                                                    title="Edit Product"
                                                >
                                                    <i className="ri-pencil-line text-lg"></i>
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>


                    {/* Empty State */}

                    {products.length === 0 && (

                        <div className="w-full min-h-64 flex flex-col items-center justify-center text-center">

                            <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-4">

                                <i className="ri-shopping-bag-3-line text-4xl text-amber-500"></i>

                            </div>

                            <h2 className="text-lg font-semibold text-gray-700">
                                No Products Found
                            </h2>

                            <p className="text-sm text-gray-400 mt-1">
                                Add your first product to get started.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default AddProduct;
