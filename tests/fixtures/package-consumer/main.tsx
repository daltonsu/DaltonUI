import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  App,
  Button,
  DateTimeRangePicker,
  DaltUIProvider,
  Input,
  Table,
  type DateTimeRange,
  type TableProps,
  type ThemeId,
} from "dalton-ui";
import "dalton-ui/style.css";

type Row = { key: string; name: string };
const columns: TableProps<Row>["columns"] = [
  { dataIndex: "name", title: "名称" },
];

function Feedback() {
  const { message, modal } = App.useApp();
  return (
    <>
      <Button onClick={() => message.success("包内消息正常")}>消息</Button>
      <Button
        onClick={() =>
          modal.confirm({ title: "包内弹窗", content: "确认测试" })
        }
      >
        弹窗
      </Button>
    </>
  );
}

function Consumer() {
  const [themeId, setThemeId] = useState<ThemeId>("forest");
  const [text, setText] = useState("");
  const [range, setRange] = useState<DateTimeRange>({
    from: "2026-12-06T09:00",
    to: "2026-12-07T10:00",
  });
  return (
    <>
      <p id="host">宿主页面</p>
      <DaltUIProvider
        preferences={{ themeId, dateFormat: "YYYY/MM/DD", weekStartsOn: 0 }}
      >
        <Button type="primary" onClick={() => setThemeId("blue-dark")}>
          切换主题
        </Button>
        <Input
          aria-label="宿主输入"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <Feedback />
        <Table<Row>
          columns={columns}
          dataSource={[{ key: "1", name: "已安装的包" }]}
          pagination={false}
        />
        <DateTimeRangePicker value={range} onChange={setRange} defaultOpen />
        <output id="range">{JSON.stringify(range)}</output>
        <section id="nested">
          <DaltUIProvider preferences={{ themeId: "violet" }}>
            <Button type="primary">独立主题</Button>
          </DaltUIProvider>
        </section>
      </DaltUIProvider>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Consumer />);
