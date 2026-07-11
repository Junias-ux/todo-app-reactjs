import { Trash } from "lucide-react";

type Priority = 'Urgente' | 'Moyenne' | 'Basse';

type Todo = {
  id: number;
  text: string;
  priority: Priority;
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected : boolean;
    onToggleSelect: (id: number) => void;
}

const TodoItem = ({ todo , onDelete , isSelected, onToggleSelect}: Props) => {
    return (
        <li className="p-3">
           <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input 
                type="checkbox" 
                className="checkbox checkbox-primary checkbox-sm" 
                checked={isSelected}
                onChange={() => onToggleSelect(todo.id)}
                />
                <span className="text-md font-bold wrap-break-word">
                    <span>{todo.text}</span>
                </span>
                <span
                className={`badge badge-sm badge-soft
                    ${todo.priority === 'Urgente' 
                        ? 'badge-error' 
                        : todo.priority === 'Moyenne' 
                        ? 'badge-warning' 
                        : 'badge-success' }`}
                >
                    {todo.priority}
                </span>
            </div>
            <button
            onClick={onDelete}
            className="btn btn-sm btn-error btn-soft self-start sm:self-auto"
            >
                <Trash className="w-4 h-4" />
            </button>
           </div>
        </li>
    )
}

export default TodoItem;