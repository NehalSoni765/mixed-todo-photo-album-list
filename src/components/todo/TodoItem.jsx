import { List, Tag } from "antd";
import TodoActions from "./TodoActions";
import { CheckCircleOutlined } from "@ant-design/icons";
import TodoModal from "./TodoModal";

const TodoItem = ({ item, actions, modalState, onClose }) => {
  return (
    <>
      <List.Item actions={[<TodoActions actions={actions} item={item} />]}>
        <List.Item.Meta avatar={<CheckCircleOutlined title="Todo" />} />
        <List.Item.Meta title={item.title} />
        <List.Item.Meta
          description={
            <Tag color={item.completed ? "green" : "red"}>
              {item.completed ? "Completed" : "Pending"}
            </Tag>
          }
        />
      </List.Item>
      {modalState.open &&
        modalState.item.id === item.id &&
        modalState.mode === "view" && (
          <TodoModal item={modalState.item} onClose={onClose} />
        )}
    </>
  );
};

export default TodoItem;
