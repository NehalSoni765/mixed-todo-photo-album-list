import { useState } from "react";
import { PhotoItem } from "../photo";
import { AlbumItem } from "../album";
import { TodoItem } from "../todo";
import FAList from "../common/list/FAList";
import useTodoActions from "../todo/useTodoActions";
import usePhotoActions from "../photo/usePhotoActions";
import useAlbumActions from "../album/useAlbumActions";

const MixedList = ({ data }) => {
  const [dataSource, setDataSource] = useState(data);
  const {
    modalState: todoState,
    close: todoClose,
    ...todoRest
  } = useTodoActions(setDataSource);
  const {
    modalState: photoState,
    close: photoClose,
    contextHolder,
    ...photoRest
  } = usePhotoActions(setDataSource);
  const {
    modalState: albumState,
    close: albumClose,
    ...albumRest
  } = useAlbumActions(setDataSource);

  const renderItem = (item) => {
    if (item.type === "todo")
      return (
        <TodoItem
          item={item}
          actions={todoRest}
          modalState={todoState}
          onClose={todoClose}
        />
      );
    if (item.type === "photo")
      return (
        <PhotoItem
          item={item}
          actions={photoRest}
          modalState={photoState}
          onClose={photoClose}
        />
      );
    if (item.type === "album")
      return (
        <AlbumItem
          item={item}
          actions={albumRest}
          modalState={albumState}
          onClose={albumClose}
        />
      );
  };

  return (
    <>
      {contextHolder}
      <FAList dataSource={dataSource} renderItem={renderItem} />
    </>
  );
};

export default MixedList;
