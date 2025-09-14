import { useEffect, useState } from "react";
import {
  Tabs,
  Skeleton,
  Layout,
  Typography,
  theme,
  ConfigProvider,
  Space,
  Switch,
} from "antd";
import "antd/dist/reset.css";
import { PhotoList } from "./components/photo";
import { AlbumList } from "./components/album";
import { TodoList } from "./components/todo";
import { MixedList } from "./components/mixed";
import { fetchTodos } from "./services/todoService";
import { fetchPhotos } from "./services/photoService";
import { fetchAlbums } from "./services/albumService";
import {
  CheckCircleOutlined,
  PictureOutlined,
  FolderOpenOutlined,
  AppstoreOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";

const { Header, Content } = Layout;
const { Title } = Typography;

function shuffle(arr) {
  return arr
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

function App() {
  const [activeKey, setActiveKey] = useState("todo");
  const [photos, setPhotos] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [todos, setTodos] = useState([]);
  const [mixed, setMixed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    Promise.all([fetchPhotos(), fetchAlbums(), fetchTodos()]).then(
      ([photoRes, albumRes, todoRes]) => {
        const todos = todoRes.map((t) => ({ type: "todo", ...t }));
        const photos = photoRes.map((p) => ({ type: "photo", ...p }));
        const albums = albumRes.map((a) => ({ type: "album", ...a }));
        setTodos(todos);
        setPhotos(photos);
        setAlbums(albums);
        setMixed(shuffle([...todos, ...photos, ...albums]));
        setLoading(false);
      }
    );
  }, []);

  if (loading)
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Skeleton />
      </div>
    );
  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Layout>
        <Header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: darkMode ? "#1f1f1f" : "#fff",
            padding: "0 24px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <Title level={3}>Dashboard</Title>
          <Switch
            checked={darkMode}
            onChange={setDarkMode}
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
          />
        </Header>

        <Content style={{ padding: "24px" }}>
          <Tabs
            activeKey={activeKey}
            onChange={setActiveKey}
            centered
            size="large"
            items={[
              {
                key: "todo",
                label: (
                  <>
                    <CheckCircleOutlined /> Todo
                  </>
                ),
                children: <TodoList data={todos} />,
              },
              {
                key: "photo",
                label: (
                  <>
                    <PictureOutlined /> Photos
                  </>
                ),
                children: <PhotoList data={photos} />,
              },
              {
                key: "album",
                label: (
                  <>
                    <FolderOpenOutlined /> Albums
                  </>
                ),
                children: <AlbumList data={albums} />,
              },
              {
                key: "mixed",
                label: (
                  <>
                    <AppstoreOutlined /> Mixed
                  </>
                ),
                children: (
                  <MixedList
                    data={mixed}
                    actions={{ view: () => {}, delete: () => {} }}
                  />
                ),
              },
            ]}
          />
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
