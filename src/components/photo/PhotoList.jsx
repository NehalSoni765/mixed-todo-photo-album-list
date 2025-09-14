import { useState } from "react";
import PhotoItem from "./PhotoItem";
import FAList from "../common/list/FAList";
import usePhotoActions from "./usePhotoActions";

const PhotoList = ({ data }) => {
  const [dataSource, setDataSource] = useState(data);
  const { modalState, close, contextHolder, ...rest } =
    usePhotoActions(setDataSource);

  return (
    <>
      {contextHolder}
      <FAList
        dataSource={dataSource}
        renderItem={(item) => (
          <PhotoItem
            item={item}
            actions={rest}
            modalState={modalState}
            onClose={close}
          />
        )}
      />
    </>
  );
};

export default PhotoList;
