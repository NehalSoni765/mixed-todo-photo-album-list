import { Button } from "antd";
import {
  ArrowRightOutlined,
  DeleteOutlined,
  StarFilled,
  StarOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";

const AlbumActions = ({ actions = {}, item }) => {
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
      {actions.share && (
        <Button
          color="purple"
          variant="outlined"
          title={"Share"}
          onClick={() => actions.share(item)}
          icon={<ShareAltOutlined />}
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

export default AlbumActions;
