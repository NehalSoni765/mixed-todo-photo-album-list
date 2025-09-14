import { List } from "antd";
import AlbumActions from "./AlbumActions";
import { FolderOpenOutlined } from "@ant-design/icons";
import AlbumModal from "./AlbumModal";

const AlbumItem = ({ item, actions, modalState, onClose }) => {
  return (
    <>
      <List.Item actions={[<AlbumActions actions={actions} item={item} />]}>
        <List.Item.Meta avatar={<FolderOpenOutlined title="Album" />} />
        <List.Item.Meta title={item.title} />
        <List.Item.Meta />
      </List.Item>
      {modalState.open &&
        modalState.item.id === item.id &&
        modalState.mode === "view" && (
          <AlbumModal item={modalState.item} onClose={onClose} />
        )}
    </>
  );
};
export default AlbumItem;
