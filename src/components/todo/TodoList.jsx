import { useState } from "react";
import TodoItem from "./TodoItem";
import useTodoActions from "./useTodoActions";
import FAList from "../common/list/FAList";

const TodoList = ({ data }) => {
  const [dataSource, setDataSource] = useState(data);
  const { modalState, close, ...rest } = useTodoActions(setDataSource);

  return (
    <FAList
      dataSource={dataSource}
      renderItem={(item) => (
        <TodoItem
          item={item}
          actions={rest}
          modalState={modalState}
          onClose={close}
        />
      )}
    />
  );
};
export default TodoList;
