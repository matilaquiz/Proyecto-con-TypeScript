import { Tarea } from "./Tarea";

type ListaTareas = {
  listaTareas: string[];
  borrarTarea: (index: number) => void;
};

export function ListaTareas({ listaTareas, borrarTarea }: ListaTareas) {
  return (
    <div>
      <div className="taskList">
        {listaTareas.map((task, index) => (
          <Tarea
            key={index}
            tarea={task}
            borrarTarea={() => borrarTarea(index)}
          ></Tarea>
        ))}
      </div>
    </div>
  );
}
