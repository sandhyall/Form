import React from "react";

const Enquerylist = ({ enquiries = [], handleDelete, handleEdit }) => {
  return (
    <div className="flex justify-end items-start bg-gray-100 p-10 w-full">
      <div className="w-full bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
          Enquiry List
        </h1>

        <table className="w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-3 text-left">SR No</th>
              <th className="py-2 px-3 text-left">Name</th>
              <th className="py-2 px-3 text-left">Email</th>
              <th className="py-2 px-3 text-left">Phone</th>
              <th className="py-2 px-3 text-left">Delete</th>
              <th className="py-2 px-3 text-left">Edit</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No enquiries found
                </td>
              </tr>
            ) : (
              enquiries.map(
                (item, index) =>
                  item?._id && (
                    <tr key={item._id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3">{index + 1}</td>
                      <td className="py-2 px-3">{item.name}</td>
                      <td className="py-2 px-3">{item.email}</td>
                      <td className="py-2 px-3">{item.phone}</td>

                      <td className="py-2 px-3">
                        <button
                          onClick={() => handleDelete(index)}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </td>

                      <td className="py-2 px-3">
                        <button
                          onClick={() => handleEdit(index)}
                          className="text-blue-500 hover:underline"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Enquerylist;
