import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { VITE_API_AUTH } from '../auth/constant'
import toast from 'react-hot-toast'

function Profile() {

  const authUser = JSON.parse(localStorage.getItem("user"))

  const [editUser, setEditUser] = useState(authUser)
  const [edit, setEdit] = useState(false)

  // Updating profile
  const updateProfile = async (e) => {
    e.preventDefault()

    try {

      const res = await fetch(`${VITE_API_AUTH}/${authUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(editUser)
      })

      const data = await res.json()

      if (res.ok) {

        localStorage.setItem("user", JSON.stringify(data))

        setEditUser(data)

        toast.success("Profile updated successfully!")

        setEdit(false)
      }

    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
    }
  }

  return (
    <div className='bg-gray-100 min-h-screen'>

      <Sidebar />

      <div className='ml-16 md:ml-64 p-6'>

        <div className="w-full md:w-1/2 lg:w-1/3">

          <form
            onSubmit={updateProfile}
            className="bg-white rounded-2xl shadow-lg p-6 space-y-6 border border-gray-100"
          >

            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-gray-800">
                {edit ? "Edit User Profile" : "User Profile"}
              </h1>

              <p className="text-sm text-gray-500">
                Manage your personal information
              </p>
            </div>

            <div className="space-y-4">

              {/* Username */}
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-gray-600"
                >
                  Username
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  value={editUser?.username}
                  onChange={(e) =>
                    setEditUser({
                      ...editUser,
                      username: e.target.value
                    })
                  }
                  disabled={!edit}
                  className={`mt-1 w-full px-3 py-2 rounded-xl border border-gray-200
                  focus:outline-none focus:ring-2 focus:ring-amber-500
                  ${!edit ? "bg-gray-100 cursor-not-allowed" : ""}
                  `}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-600"
                >
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={editUser?.email}
                  onChange={(e) =>
                    setEditUser({
                      ...editUser,
                      email: e.target.value
                    })
                  }
                  disabled={!edit}
                  className={`mt-1 w-full px-3 py-2 rounded-xl border border-gray-200
                  focus:outline-none focus:ring-2 focus:ring-amber-500
                  ${!edit ? "bg-gray-100 cursor-not-allowed" : ""}
                  `}
                />
              </div>

              {/* Password */}
              {
                edit && (
                  <div>
                    <label
                      htmlFor="password"
                      className="text-sm font-medium text-gray-600"
                    >
                      Password
                    </label>

                    <input
                      type="password"
                      id="password"
                      autoComplete='off'
                      onChange={(e) =>
                        setEditUser({
                          ...editUser,
                          password: e.target.value
                        })
                      }
                      placeholder="Enter new password"
                      className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200
                      focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                )
              }

            </div>

            <div className="border-t border-gray-100"></div>

            {
              edit ? (
                <div className='flex gap-x-2'>

                  <button
                    type="button"
                    onClick={() => {
                      setEdit(false)
                      setEditUser(authUser)
                    }}
                    className="w-full py-2.5 rounded-xl font-semibold text-white
                    bg-green-700 hover:bg-green-800"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl font-semibold text-white
                    bg-amber-700 hover:bg-amber-800"
                  >
                    Save Changes
                  </button>

                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEdit(true)}
                  className="w-full py-2.5 rounded-xl font-semibold text-white
                  bg-amber-700 hover:bg-amber-800"
                >
                  Edit Profile
                </button>
              )
            }

          </form>
        </div>

      </div>
    </div>
  )
}

export default Profile