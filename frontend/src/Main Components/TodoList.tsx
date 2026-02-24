import type { ITodo } from "./Todo";

interface TodoListProps {
  todos: ITodo[];
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (id: string, desc: string) => void;
}

const TodoList = ({ todos, onDelete, onToggle, onEdit }: TodoListProps) => {
  return (
    <div className="w-full max-w-110 mx-auto mt-10">
      {/* Section title */}
      <h1 className="text-xl font-semibold mb-4 text-gray-800">
        {" "}
        {todos.length > 0 && `All Todos`}
      </h1>

      {/* Todo Card */}
      {todos.map((todo) => (
        <div
          key={todo._id}
          className="bg-white p-4 rounded-xl shadow flex items-center justify-between mb-3"
        >
          {/* Todo text */}
          {todo.isCompleted ? (
            <p className="text-gray-800 font-medium line-through">
              {todo.desc}
            </p>
          ) : (
            <p className="text-gray-800 font-medium">{todo.desc}</p>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            {!todo.isCompleted && (
              <button
                className="px-3 py-1 text-sm rounded-md bg-blue-500 text-white hover:bg-blue-600 transition duration-300"
                onClick={() => onEdit(todo._id, todo.desc)}
              >
                Edit
              </button>
            )}

            {!todo.isCompleted && (
              <button
                className="px-3 py-1 text-sm rounded-md bg-green-500 text-white hover:bg-green-600 transition"
                onClick={() => onToggle(todo._id)}
              >
                Done
              </button>
            )}

             {todo.isCompleted && <h1 className="text-emerald-500">Completed</h1>}

            {/* {!todo.isCompleted && ( */}
              <button
                className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                onClick={() => onDelete(todo._id)}
              >
                Delete
              </button>
            {/* )} */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;

// import type { ITodo } from "./Todo";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";

// interface TodoListProps {
//   todos: ITodo[];
//   onToggle: (id: number) => void;
//   onDelete: (id: number) => void;
//   onEdit: (id: number, desc: string) => void;
// }

// const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => {
//   if (todos.length === 0) return null;

//   return (
//     <div className="mt-6 space-y-3">
//       {todos.map((todo) => (
//         <Card
//           key={todo.id}
//           className="flex items-center justify-between p-4"
//         >
//           <div className="flex flex-col gap-1">
//             <p
//               className={`font-medium ${
//                 todo.isCompleted
//                   ? "line-through text-muted-foreground"
//                   : ""
//               }`}
//             >
//               {todo.desc}
//             </p>

//             {todo.isCompleted && (
//               <Badge variant="secondary">Completed</Badge>
//             )}
//           </div>

//           <div className="flex gap-2">
//             <Button
//               size="sm"
//               variant="outline"
//               onClick={() => onEdit(todo.id, todo.desc)}
//             >
//               Edit
//             </Button>

//             <Button
//               size="sm"
//               variant="secondary"
//               onClick={() => onToggle(todo.id)}
//             >
//               Done
//             </Button>

//             <Button
//               size="sm"
//               variant="destructive"
//               onClick={() => onDelete(todo.id)}
//             >
//               Delete
//             </Button>
//           </div>
//         </Card>
//       ))}
//     </div>
//   );
// };

// export default TodoList;
