import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { VITE_API_EMP } from '../auth/constant'
import toast from 'react-hot-toast'

function Employees() {

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        city: "",
        designation: ""
    })

    const [employees, setEmployees] = useState([])
    const [edit, setEdit] = useState(false)
    const [editId, setEditId] = useState(null)
     const [search, setSearch] = useState("")



        //   filter function
    const  filteredEmployees = employees.filter((emp)=>
         (emp.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (emp.email || "").toLowerCase().includes(search.toLowerCase()) ||
        (emp.city || "").toLowerCase().includes(search.toLowerCase()) ||
        (emp.designation || "").toLowerCase().includes(search.toLowerCase())
    )

    // searching and pagination

     const [currentPage, setCurrentPage] = useState(1)
     const [itemsPerPage, setItemsPerPage] = useState(4)

      const lastIndex = currentPage * itemsPerPage   
      const firstIndex = lastIndex - itemsPerPage  
      
      const currentEmployees = filteredEmployees.slice(firstIndex, lastIndex)

      const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)




    // handleEdit
    function handleEdit(emp)
    {
        setEdit(true)
        setEditId(emp?.id)
        setEmployee({
        name:emp?.name || "",
        email:emp?.email || "",
        city:emp?.city || "",
        designation:emp?.designation || "",
      })
    }

    // Handle Input Change
    function handleChange(e) {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        })
    }

    // Delete Employee
    async function handleDelete(id) {

        try {

            const res = await fetch(`${VITE_API_EMP}/${id}`, {
                method: "DELETE"
            })

            if (res?.ok) {
                toast.success("Record deleted successfully!")
                getEmployees()
            }

        } catch (error) {
            console.log(error)
        }
    }

    // Add | Edit  Employee
async function handleSubmit(e) {
    e.preventDefault();

    try {

        let url = edit
            ? `${VITE_API_EMP}/${editId}`
            : VITE_API_EMP;

        let method = edit ? "PUT" : "POST";

        let res = await fetch(url, {
            method,
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(employee)
        });

        if (res.ok) {

            toast.success(
                edit
                    ? "Employee Updated Successfully!"
                    : "New Employee Added!"
            );

            getEmployees();

            setEmployee({
                name: "",
                email: "",
                city: "",
                designation: ""
            });

            setEdit(false);
        }

    } catch (error) {
        console.log(error);
    }
}

    // Get All Employees
    async function getEmployees() {

        try {

            const res = await fetch(VITE_API_EMP)
            const data = await res.json()

            setEmployees(data)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getEmployees()
    }, [])

    return (
        <div className="bg-gray-100 min-h-screen">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="ml-16 md:ml-64 p-4 md:p-6 space-y-6">

                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Employees Dashboard
                    </h1>

                    <p className="text-gray-500 text-sm">
                        Manage employees efficiently
                    </p>
                </div>

                {/* Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Form Card */}
                    <div className="bg-white rounded-xl shadow p-5 lg:col-span-1">

                        <h2 className="text-lg font-semibold mb-4 text-gray-700">
                            {edit ? "Edit Employee" : "Add Employee"}

                        </h2>

                        <form className="space-y-3">

                            {/* Name */}
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full border border-zinc-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-zinc-600  focus:border-transparent"
                                name="name"
                                value={employee.name}
                                onChange={handleChange}
                            />


                            {/* Email */}
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full border border-zinc-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent"
                                name="email"
                                value={employee.email}
                                onChange={handleChange}
                            />

                            {/* City */}
                            <input
                                type="text"
                                placeholder="City"
                                className="w-full border border-zinc-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent"
                                name="city"
                                value={employee.city}
                                onChange={handleChange}
                            />

                            {/* Designation */}
                            <input
                                type="text"
                                placeholder="Designation"
                                className="w-full border border-zinc-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:border-transparent"
                                name="designation"
                                value={employee.designation}
                                onChange={handleChange}
                            />

                            {/* Submit Button */}
                          {
                            edit 
                            ?<div className='flex gap-x-2'>
                                  <button
                                type="submit"
                                className="w-full bg-red-800 text-white py-2 rounded-lg font-semibold text-sm
                                hover:bg-red-700 transition"
                                 
                            >
                                Cancel
                            </button>
                              <button
                                type="submit"
                                className="w-full bg-green-800 text-white py-2 rounded-lg font-semibold text-sm
                                hover:bg-green-700 transition"
                             onClick={handleSubmit}
                            >
                                Save
                            </button>
                            </div>
                            :<div>
                                  <button
                                type="submit"
                                className="w-full bg-gray-800 text-white py-2 rounded-lg font-semibold text-sm
                                hover:bg-gray-700 transition"
                                 onClick={handleSubmit}
                            >
                                Add Employee
                            </button>
                            </div>
                          }


                        </form>
                    </div>

                    {/* Table Card */}
                    <div className="bg-white rounded-xl shadow p-5 lg:col-span-2 overflow-x-auto">

                        <div className='grid grid-cols-1 md:grid-cols-2'>
                           <h2 className="text-lg font-semibold mb-4 text-gray-700">
                            Employee List
                           </h2>
                            <input
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value)
                                    setCurrentPage(1)
                                }}
                                placeholder="Search employees..."
                                className="border border-zinc-500 
                                focus:border-0  focus:border-zinc-900 mb-2 px-2 py-1 rounded w-full"/>

                        </div>

                        <table className="w-full text-sm">

                            <thead>
                                <tr className="bg-gray-100 text-left text-gray-600">
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">City</th>
                                    <th className="p-3">Designation</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    currentEmployees?.length > 0

                                        ? currentEmployees.map((emp) => (

                                            <tr
                                                className="hover:bg-gray-50 transition"
                                                key={emp.id}
                                            >

                                                <td className="p-3 capitalize">
                                                    {emp?.name}
                                                </td>

                                                <td className="p-3">
                                                    {emp?.email}
                                                </td>

                                                <td className="p-3">
                                                    {emp?.city}
                                                </td>

                                                <td className="p-3">
                                                    {emp?.designation}
                                                </td>

                                                <td className="p-3 flex gap-2">

                                                    {/* Edit */}
                                                    <button
                                                        className="px-3 py-1 text-xs rounded bg-teal-600 text-white hover:bg-teal-700 transition"
                                                        onClick={() =>handleEdit(emp)}
                                                    >
                                                        Edit
                                                    </button>

                                                    {/* Delete */}
                                                    <button
                                                        className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700 transition"
                                                        onClick={() => {

                                                            if (
                                                                window.confirm(
                                                                    "Are you sure to delete?"
                                                                )
                                                            ) {
                                                                handleDelete(emp.id)
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>
                                        ))

                                        : (
                                            <tr>
                                                <td
                                                    colSpan="5"
                                                    className="text-center p-4 text-gray-500"
                                                >
                                                    No record found
                                                </td>
                                            </tr>
                                        )
                                }

                            </tbody>

                        </table>

                        {/* Pagination */}
                         <div className="flex items-center justify-center gap-3 mt-4">
                             <button className="px-3 py-1 text-xs bg-gray-800 text-white rounded 
                                    disabled:opacity-50"
                                    disabled={currentPage === 1}
                                     onClick={() => setCurrentPage((p) => p - 1)}
                                    >
                                Previous
                            </button>
                           <span className="text-xs text-gray-600">
                                 {currentPage} / {totalPages || 1}
                           </span>

                            <button className="px-3 py-1 text-xs bg-gray-800 text-white rounded 
                                    disabled:opacity-50"
                                    disabled={currentPage === totalPages || totalPages === 0}
                                    onClick={() => setCurrentPage((p) => p + 1)}
                                    >
                                Next
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Employees