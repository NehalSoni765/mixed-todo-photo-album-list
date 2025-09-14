import { Button, Modal,  Typography } from "antd";
import { StarFilled } from "@ant-design/icons";

const PhotoModal = ({ item, onClose }) => {
  return (
    <Modal
      open={true}
      onCancel={onClose}
      title={`Photo #${item.id}`}
      footer={null}
      
    >
      <Typography.Paragraph>
        <strong>Title:</strong> {item.title}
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

export default PhotoModal;
