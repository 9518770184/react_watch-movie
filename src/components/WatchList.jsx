import React from 'react'

function WatchList() {
  return (
    <>
    <div className='flex justify-center flex-wrap m-4 gap-4'>
      <div className='bg-blue-300 px-5 py-3 rounded-xl text-white font-bold'>Action</div>
      <div className='bg-gray-300 px-5 py-3 rounded-xl text-gray font-bold'>Action</div>
    </div>
    <div className='flex justify-center my-5'>
      <input className='bg-gray-200 w-[20rem] h-[3rem] outline-none px-2 rounded-lg' type="text" />
    </div>
    <div className='overflow-hidden rounded-lg border border-dray-200 m-8'>
      <table className='w-full text-gray-800 text-center'>
        <thead className='border-b-2'>
          <tr>
            <th>Name</th>
            <th>Rating</th>
            <th>Popularity</th>
            <th>Gener</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className='flex items-center p-4'>
              <img className='w-[20rem] h-[10rem]' src="https://i.redd.it/what-has-happened-to-movie-posters-v0-tm2y16wnnhb81.jpg?width=1125&format=pjpg&auto=webp&s=97db2d4cf6f056764108c5f0023458eca6165211" alt="" />
              <div className='px-4'>Uncharted</div>
            </td>
            <td>9.1</td>
            <td>8.2</td>
            <td>Action</td>
            <td className='text-red-800'> Delete</td>
          </tr>
        </tbody>
      </table>
    </div>
    </>
  )
}

export default WatchList