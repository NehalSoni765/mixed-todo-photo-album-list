import { Button, Modal, Tag, Typography } from "antd";
import { StarFilled } from "@ant-design/icons";

const TodoModal = ({ item, onClose }) => {
  return (
    <Modal
      open={true}
      onCancel={onClose}
      title={`Todo #${item.id}`}
      footer={null}
    >
      <Typography.Paragraph>
        <strong>Title:</strong> {item.title}
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Status:</strong>{" "}
        <Tag color={item.completed ? "green" : "red"}>
          {item.completed ? "Completed" : "Pending"}
        </Tag>
      </Typography.Paragraph>
      {item.important && (
        <Typography.Paragraph>
          <Button
            color="orange"
            variant="borderless"
            title={"Mark Important"}
            icon={<StarFilled />}
          />
          Marked as Important
        </Typography.Paragraph>
      )}
    </Modal>
  );
};

export default TodoModal;
