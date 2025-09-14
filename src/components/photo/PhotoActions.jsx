import { Button } from "antd";
import {
  ArrowRightOutlined,
  DeleteOutlined,
  StarFilled,
  StarOutlined,
  CopyOutlined,
} from "@ant-design/icons";

const PhotoActions = ({ actions = {}, item }) => {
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
      {actions.copy && (
        <Button
          color="purple"
          variant="outlined"
          title={"copy"}
          onClick={() => actions.copy(item)}
          icon={<CopyOutlined />}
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

export default PhotoActions;
