
export const AddStudents = () => {

    return (
        <>
        <h2 className="text-center py-2">Add more</h2>

        <form className="flex justify-center">
            {/* <label htmlFor="int-n">insert</label> */}
            <input type="text" className="form-input bg-stone-100 px-8 py-1 rounded-md" placeholder="get into student name" name="int-n"/>
        </form>
        </>
    )
}