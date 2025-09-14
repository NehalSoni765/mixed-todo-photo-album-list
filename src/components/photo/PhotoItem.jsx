import { Avatar, List } from "antd";
import PhotoActions from "./PhotoActions";
import { PictureOutlined } from "@ant-design/icons";
import PhotoModal from "./PhotoModal";

const PhotoItem = ({ item, actions, modalState, onClose }) => {
  return (
    <>
      <List.Item actions={[<PhotoActions actions={actions} item={item} />]}>
        <List.Item.Meta avatar={<PictureOutlined title="Photo" />} />
        <List.Item.Meta title={item.title} />
        <List.Item.Meta avatar={<Avatar src={item.thumbnailUrl} />} />
      </List.Item>
      {modalState.open &&
        modalState.item.id === item.id &&
        modalState.mode === "view" && (
          <PhotoModal item={modalState.item} onClose={onClose} />
        )}
    </>
  );
};

export default PhotoItem;
