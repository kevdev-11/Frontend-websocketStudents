import { useEffect, useState } from "react";
import PropTypes from "prop-types";

export const StudentList = ({ data, vote }) => {

    const [students, setStudents] = useState(data);

    
    useEffect(() => {
        setStudents(data)
    }, [data])
    
    const createRows = () => {
        return students.map(student => (
            <tr key={student.id}>
                <td>
                    <button 
                    className="py-2 px-4 border-2 border-borders text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
                    onClick={()=>vote(student.id)}>
                        up
                    </button>
                </td>
                <td>
                    <input type="text" className="rounded-md border-2 border-borders" value={student.name}/>
                </td>
                <td>
                    {student.votes}
                </td>
                <td>
                    <button className="py-2 px-8 border-2 border-danger rounded-md font-light text-white shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
                        delete
                    </button>
                </td>
            </tr>
        ))
        };

  return (
    <>
    <div className="flex flex-col py-2 pt-4 mb-7">
  
      <h3 className="mb-4 ml-6">Here is the stundeList component</h3>
    
      <table className="table- bg-stone-600 border-spacing-2 flex-1">
        <thead className="table-header bg-stone-800">
          <tr>
            <th></th>
            <th className="border border-slate-500">Name</th>
            <th className="border border-slate-500">Votes</th>
            <th className="border border-slate-500">Delete</th>
          </tr>
        </thead>
        <tbody>
            {createRows()}
          {/* <tr>
            <td className="flex justify-center">
              <button className="py-2 px-4 border-2 border-borders text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
                +1
              </button>
            </td>
            <td>
              <input type="text" className="rounded-md border-2 border-borders" />
            </td>
            <td>
              <input type="text" className="rounded-md border-2 border-borders" />
            </td>
            <td>
              <input type="text" className="rounded-md border-2 border-borders" />
            </td>
          </tr> */}
        </tbody>
      </table>
      </div>
    </>
  );
};

StudentList.propTypes = {
    data: PropTypes.array,
    vote: PropTypes.func
}