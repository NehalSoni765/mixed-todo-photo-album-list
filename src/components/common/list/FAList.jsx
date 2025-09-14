import { List } from "antd";

const FAList = ({ dataSource, renderItem, ...props }) => {
  return (
    <List dataSource={dataSource} renderItem={renderItem} {...props} bordered />
  );
};

export default FAList;
