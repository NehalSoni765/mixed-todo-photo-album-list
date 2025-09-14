import { useState } from "react";
import AlbumItem from "./AlbumItem";
import FAList from "../common/list/FAList";
import useAlbumActions from "./useAlbumActions";

const AlbumList = ({ data }) => {
  const [dataSource, setDataSource] = useState(data);
  const { modalState, close, ...rest } = useAlbumActions(setDataSource);

  return (
    <FAList
      dataSource={dataSource}
      renderItem={(item) => (
        <AlbumItem
          item={item}
          actions={rest}
          modalState={modalState}
          onClose={close}
        />
      )}
    />
  );
};

export default AlbumList;
