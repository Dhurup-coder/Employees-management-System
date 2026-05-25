import React from 'react'
import { useForm } from 'react-hook-form'
import { NavLink } from 'react-router-dom'
import { VITE_API_AUTH } from './constant'
import toast from 'react-hot-toast'

function Register() {

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onsubmit = async (data) => {
    try {
      const res = await fetch(VITE_API_AUTH, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(data)
      })

      if (res?.ok) {
        console.log("ok")
        toast.success("Account created successfully!")
        reset()
      }

    } catch (error) {
      console.log(error)
    }
  }


  return (
    <div className='flex justify-center items-center h-screen w-screen 
    bg-linear-[45deg] from-teal-600 from-50% to-gray-100 to-50%'>
      <div className='shadow p-5 bg-white rounded-2xl'>
        <h1 className='text-xl mb-3'>Registeration Form</h1>
        <form onSubmit={handleSubmit(onsubmit)}>
          <div>
            <label htmlFor="username">Username</label>
            <input type="text" id='username'
              className='border border-gray-500 w-full rounded outline-0 px-2 py-1'
              {...register("username", { required: true })}
            />
            {errors.username && <small className='text-sm text-red-500 font-semibold mb-1'>Name is Required!</small>}
          </div>
          <div className='mb-1'>
            <label htmlFor="email">Email</label>
            <input type="email" id='email'
              className='border border-gray-500 w-full rounded outline-0 px-2 py-1'
              {...register("email", { required: true })} />
            {errors.email && <small className='text-sm text-red-500 font-semibold mb-1'>Email is Required!</small>}
          </div>
          <div className='mb-1'>
            <label htmlFor="pass">Password</label>
            <input type="password" id='pass'
              className='border border-gray-500 w-full rounded outline-0 px-2 py-1 mb-1'
              {...register("password", { required: true })}
            />
            {errors.password && <small className='text-sm text-red-500 font-semibold'>Password is Required!</small>}
          </div>
          <div className='mt-3'>

            <button className='bg-teal-700 font-semibold w-full p-2 rounded text-white hover:cursor-pointer hover:bg-teal-800' disabled={isSubmitting}>
              {isSubmitting ? "Registering..." : "Register"}
            </button>

            <p className='mt-2 text-sm text-center'>Already registered?
              <NavLink to="/" className="px-2 font-semibold hover:cursor-pointer 
                      hover:text-blue-600 hover:underline">Click here</NavLink> </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register









































































/// modern ui
// import React from 'react'
// import { useForm } from 'react-hook-form'
// import { NavLink } from 'react-router-dom'
// import { VITE_API_AUTH } from './constant'
// import toast from 'react-hot-toast'

// function Register() {

//   const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

//   const onsubmit = async (data) => {
//     try {
//       const res = await fetch(VITE_API_AUTH, {
//         method: "POST",
//         headers: {
//           "content-type": "application/json"
//         },
//         body: JSON.stringify(data)
//       })

//       if (res?.ok) {
//         toast.success("Account created successfully!")
//         reset()
//       }

//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center
//       bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">

//       {/* Card */}
//       <div className="w-full max-w-md p-8 rounded-2xl
//         bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

//         {/* Header */}
//         <h1 className="text-3xl font-bold text-white text-center">
//           Create Account
//         </h1>

//         <p className="text-gray-300 text-center text-sm mt-2 mb-6">
//           Join Employee Management System
//         </p>

//         <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">

//           {/* Username */}
//           <div>
//             <label className="text-sm text-gray-200">Username</label>
//             <input
//               type="text"
//               placeholder="Enter username"
//               className="w-full mt-1 px-3 py-2 rounded-lg
//               bg-white/10 text-white border border-white/20
//               focus:outline-none focus:ring-2 focus:ring-teal-400"
//               {...register("username", { required: true })}
//             />
//             {errors.username && (
//               <p className="text-red-400 text-xs mt-1">Username required</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-sm text-gray-200">Email</label>
//             <input
//               type="email"
//               placeholder="Enter email"
//               className="w-full mt-1 px-3 py-2 rounded-lg
//               bg-white/10 text-white border border-white/20
//               focus:outline-none focus:ring-2 focus:ring-teal-400"
//               {...register("email", { required: true })}
//             />
//             {errors.email && (
//               <p className="text-red-400 text-xs mt-1">Email required</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-sm text-gray-200">Password</label>
//             <input
//               type="password"
//               placeholder="Enter password"
//               className="w-full mt-1 px-3 py-2 rounded-lg
//               bg-white/10 text-white border border-white/20
//               focus:outline-none focus:ring-2 focus:ring-teal-400"
//               {...register("password", { required: true })}
//             />
//             {errors.password && (
//               <p className="text-red-400 text-xs mt-1">Password required</p>
//             )}
//           </div>

//           {/* Button */}
//           <button
//             disabled={isSubmitting}
//             className="w-full py-2 rounded-lg font-semibold text-white
//             bg-gradient-to-r from-teal-500 to-emerald-500
//             hover:from-teal-600 hover:to-emerald-600
//             transition-all duration-200
//             disabled:opacity-50"
//           >
//             {isSubmitting ? "Creating account..." : "Register"}
//           </button>

//         </form>

//         {/* Footer */}
//         <p className="text-center text-sm text-gray-300 mt-5">
//           Already have an account?
//           <NavLink
//             to="/"
//             className="text-teal-400 font-semibold ml-1 hover:underline"
//           >
//             Login
//           </NavLink>
//         </p>

//       </div>
//     </div>
//   )
// }

// export default Register