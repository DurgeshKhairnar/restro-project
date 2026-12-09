
import toast, { Toaster } from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { addCategory, getCategory } from '../../.././redux/slicer/categorySlicer.js';
import { useEffect, useState } from 'react';
import {
    postCategory,
    fetchCategory,
    updateCategory,
    deleteCategory
} from '../../../API/category.js';

function AddCategory() {

    const [categoryName, setCategoryName] = useState('');
    const [isUpdate, setUpdate] = useState(false);
    const [id, setId] = useState(0);

    const category = useSelector(state => state.categorys.category);
    const dispatch = useDispatch();

    async function loadData() {
        try {
            const categoryData = await fetchCategory();
            dispatch(getCategory(categoryData));
        } catch (e) {
            console.log(`useEff ${e.message}`);
        }
    }

    useEffect(() => {
        loadData();
    }, [dispatch]);

    async function addCategoryData() {
        try {
            if (isUpdate) {
                editCategory(categoryName);
            } else {
                const data = await postCategory(categoryName);
                toast.success('Add category successfully');
                dispatch(addCategory(data));
                setCategoryName('');
            }
        } catch (e) {
            console.log(`addCategoryData ${e.message}`);
        }
    }

    async function editCategory(category) {
        const data = await updateCategory(category, id);
        loadData();
        toast.success('Update category successfully');
        setCategoryName('');
        setUpdate(false);
    }

    function handleCategoryUpdate(id, categoryName) {
        console.log('is tab');
        setUpdate(true);
        setId(id);
        setCategoryName(categoryName);
    }

    async function handleDelete(id) {
        await deleteCategory(id);
        toast.success('Delete category successfully');
        loadData();
    }

    return (

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full p-4">

            <Toaster position="top-right" />

            {/* Add Category Form */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <div className="mb-7">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
                            <i className="ri-list-check-2 text-2xl text-amber-600"></i>
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                {isUpdate ? 'Update Category' : 'Add New Category'}
                            </h1>

                            <p className="text-sm text-gray-500">
                                Create and manage your food categories
                            </p>
                        </div>

                    </div>

                </div>


                <div className="flex flex-col gap-5">

                    {/* Category Name */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Category Name
                        </label>

                        <div className="relative">

                            <i className="ri-price-tag-3-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                            <input
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                className="w-full h-12 pl-10 pr-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition"
                                type="text"
                                placeholder="Enter category name"
                            />

                        </div>

                    </div>


                    {/* Submit Button */}

                    <button
                        type="button"
                        onClick={addCategoryData}
                        className="w-full h-12 mt-2 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-semibold flex items-center justify-center gap-2 shadow-md shadow-amber-100 transition-all cursor-pointer"
                    >

                        <i className={`text-xl ${isUpdate ? 'ri-edit-line' : 'ri-add-line'}`}></i>

                        {isUpdate ? 'Update Category' : 'Add Category'}

                    </button>


                    {/* Cancel Update */}

                    {isUpdate && (

                        <button
                            type="button"
                            onClick={() => {
                                setUpdate(false);
                                setCategoryName('');
                            }}
                            className="w-full h-10 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold transition cursor-pointer"
                        >
                            Cancel
                        </button>

                    )}

                </div>

            </div>



            {/* Category List */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                {/* Header */}

                <div className="flex items-center justify-between mb-6">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">
                            Category List
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Manage your food categories
                        </p>

                    </div>


                    <div className="min-w-12 h-12 px-3 rounded-xl bg-amber-100 text-amber-700 font-bold text-lg flex items-center justify-center">
                        {category.length}
                    </div>

                </div>


                {/* Category Table */}

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[350px] text-left">

                        <thead>

                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">

                                <th className="p-4 rounded-l-xl">#</th>

                                <th className="p-4">Category Name</th>

                                <th className="p-4 rounded-r-xl text-center">Action</th>

                            </tr>

                        </thead>


                        <tbody>

                            {category?.map((category, index) => (

                                <tr
                                    key={category._id}
                                    className="border-b border-gray-100 hover:bg-amber-50/40 transition"
                                >

                                    <td className="p-4 text-sm text-gray-500">
                                        {index + 1}
                                    </td>


                                    <td className="p-4">

                                        <div className="flex items-center gap-3">

                                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">

                                                <i className="ri-restaurant-2-line text-xl text-amber-600"></i>

                                            </div>

                                            <span className="font-semibold text-sm text-gray-700">
                                                {category.categoryName}
                                            </span>

                                        </div>

                                    </td>


                                    {/* Actions */}

                                    <td className="p-4">

                                        <div className="flex justify-center items-center gap-2">

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(category._id)}
                                                className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition cursor-pointer"
                                                title="Delete Category"
                                            >
                                                <i className="ri-delete-bin-7-line text-lg"></i>
                                            </button>


                                            <button
                                                type="button"
                                                onClick={() => handleCategoryUpdate(category._id, category.categoryName)}
                                                className="w-9 h-9 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-500 flex items-center justify-center transition cursor-pointer"
                                                title="Edit Category"
                                            >
                                                <i className="ri-pencil-line text-lg"></i>
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>


                    {/* Empty State */}

                    {category.length === 0 && (

                        <div className="w-full min-h-64 flex flex-col items-center justify-center text-center">

                            <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-4">

                                <i className="ri-folder-open-line text-4xl text-amber-500"></i>

                            </div>

                            <h2 className="text-lg font-semibold text-gray-700">
                                No Categories Found
                            </h2>

                            <p className="text-sm text-gray-400 mt-1">
                                Add your first food category to get started.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default AddCategory;
