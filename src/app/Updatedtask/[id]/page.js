import UpdateForm from "../../../components/updatedtaskform";

const UpdatedTask = async ({ params }) => {
  const { id } = params;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[20%_80%] h-screen ">
      <div className="hidden md:block bg-[#E8BE97] ">left</div>
      <div className="bg-[#FDF1E0] ">
        <h1 className="text-center text-[#8F4E20] text-3xl mt-7">
          Ruweidas Todo List
        </h1>
        <UpdateForm />
      </div>
    </div>
  );
};

export default UpdatedTask;
