import { Button } from "antd";
import {
  ArrowRightOutlined,
  DeleteOutlined,
  StarFilled,
  StarOutlined,
  ThunderboltFilled,
  ThunderboltOutlined,
} from "@ant-design/icons";

const TodoActions = ({ actions = {}, item }) => {
  return (
    <>
      {actions.important && (
        <Button
          color="orange"
          variant="outlined"
          title={item.important ? "Remove Important" : "Mark Important"}
          onClick={() => actions.important(item)}
          icon={item.important ? <StarFilled /> : <StarOutlined />}
        />
      )}
      {actions.status && (
        <Button
          color="purple"
          variant="outlined"
          title={item.completed ? "Mark as Pending" : "Mark as Completed"}
          onClick={() => actions.status(item)}
          icon={
            item.completed ? <ThunderboltFilled /> : <ThunderboltOutlined />
          }
        />
      )}
      {actions.view && (
        <Button
          color="cyan"
          variant="outlined"
          icon={<ArrowRightOutlined />}
          title="View"
          onClick={() => actions.view(item)}
        />
      )}
      {actions.delete && (
        <Button
          color="danger"
          variant="outlined"
          icon={<DeleteOutlined />}
          title="Delete"
          onClick={() => actions.delete(item)}
        />
      )}
    </>
  );
};

export default TodoActions;
