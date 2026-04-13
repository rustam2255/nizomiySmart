import { Table } from "antd";

import Gpa1 from "../components/students-rating-list/Gpa1";

const StudentsRatingList = () => {
  const info = {
    title: "1-kurslar bo‘yicha reyting (o‘rtacha GPA bali)",
    groups: [
      "233-22",
      "214-23",
      "201-22",
      "305-23",
      "112-22",
      "410-23",
      "320-22",
      "111-23",
      "404-22",
      "501-23",
    ],
    data: [3.9, 3.8, 3.8, 3.7, 3.7, 3.6, 3.6, 3.5, 3.5, 3.4],
    colors: [
      "#eff6ff",
      "#e0f2fe",
      "#dbeafe",
      "#bae6fd",
      "#bfdbfe",
      "#93c5fd",
      "#7dd3fc",
      "#60a5fa",
      "#38bdf8",
      "#3b82f6",
    ],
  };

  const info2 = {
    title: "2-kurslar bo‘yicha reyting (o‘rtacha GPA bali)",
    groups: [
      "221-22",
      "222-22",
      "223-22",
      "224-22",
      "225-22",
      "226-22",
      "227-22",
      "228-22",
      "229-22",
      "230-22",
    ],
    data: [3.95, 3.9, 3.85, 3.8, 3.75, 3.7, 3.65, 3.6, 3.55, 3.5],
    colors: [
      "#f0fdf4",
      "#dcfce7",
      "#bbf7d0",
      "#86efac",
      "#4ade80",
      "#22c55e",
      "#16a34a",
      "#15803d",
      "#166534",
      "#14532d",
    ],
  };

  const info3 = {
    title: "3-kurslar bo‘yicha reyting (o‘rtacha GPA bali)",
    groups: [
      "331-21",
      "332-21",
      "333-21",
      "334-21",
      "335-21",
      "336-21",
      "337-21",
      "338-21",
      "339-21",
      "340-21",
    ],
    data: [4.0, 3.95, 3.9, 3.85, 3.8, 3.75, 3.7, 3.65, 3.6, 3.55],
    colors: [
      "#fef2f2",
      "#fee2e2",
      "#fecaca",
      "#fca5a5",
      "#f87171",
      "#ef4444",
      "#dc2626",
      "#b91c1c",
      "#991b1b",
      "#7f1d1d",
    ],
  };

  const info4 = {
    title: "4-kurslar bo‘yicha reyting (o‘rtacha GPA bali)",
    groups: [
      "441-20",
      "442-20",
      "443-20",
      "444-20",
      "445-20",
      "446-20",
      "447-20",
      "448-20",
      "449-20",
      "450-20",
    ],
    data: [4.1, 4.05, 4.0, 3.95, 3.9, 3.85, 3.8, 3.75, 3.7, 3.65],
    colors: [
      "#fefce8",
      "#fef9c3",
      "#fef08a",
      "#fde047",
      "#facc15",
      "#eab308",
      "#ca8a04",
      "#a16207",
      "#854d0e",
      "#713f12",
    ],
  };

  const dataSource = [
    {
      key: 1,
      full_name: "Ali Valiyev Anvar o‘g‘li",
      course: 4,
      avg_gpa: 4.1,
      image: null,
    },
    {
      key: 2,
      full_name: "Sardor Karimov Ilhom o‘g‘li",
      course: 4,
      avg_gpa: 4.05,
      image: null,
    },
    {
      key: 3,
      full_name: "Malika Tursunova Akmal qizi",
      course: 3,
      avg_gpa: 4.0,
      image: null,
    },
    {
      key: 4,
      full_name: "Jasur Rustamov Bahodir o‘g‘li",
      course: 3,
      avg_gpa: 3.95,
      image: null,
    },
    {
      key: 5,
      full_name: "Madina Ergasheva Aziz qizi",
      course: 2,
      avg_gpa: 3.9,
      image: null,
    },
    {
      key: 6,
      full_name: "Bekzod Qodirov Shavkat o‘g‘li",
      course: 2,
      avg_gpa: 3.88,
      image: null,
    },
    {
      key: 7,
      full_name: "Sevara Raximova Otabek qizi",
      course: 1,
      avg_gpa: 3.86,
      image: null,
    },
    {
      key: 8,
      full_name: "Diyorbek Yusupov Murod o‘g‘li",
      course: 1,
      avg_gpa: 3.84,
      image: null,
    },
    {
      key: 9,
      full_name: "Aziza Nematova Ulug‘bek qizi",
      course: 3,
      avg_gpa: 3.82,
      image: null,
    },
    {
      key: 10,
      full_name: "Oybek Xasanov Sherzod o‘g‘li",
      course: 2,
      avg_gpa: 3.8,
      image: null,
    },
  ];

  const columns = [
    {
      title: "№",
      dataIndex: "key",
      key: "key",
      align: "center",
    },
    {
      title: "TALABALANING ISM, FAMILIYA, OTASINING ISMI",
      dataIndex: "full_name",
      key: "full_name",
    },
    {
      title: "Kursi",
      dataIndex: "course",
      key: "course",
      align: "center",
      render: (_, record) => <p>{record.course} - kurs</p>,
    },
    {
      title: "GPA",
      dataIndex: "avg_gpa",
      key: "avg_gpa",
      align: "center",
    },

  ];

  return (
    <div className="py-16">
      <div className="grid grid-cols-2 gap-6 mb-12">
        <Gpa1 info={info} />
        <Gpa1 info={info2} />
        <Gpa1 info={info3} />
        <Gpa1 info={info4} />
      </div>

      <Table
        dataSource={dataSource}
        columns={columns}
        pagination={false}
        bordered
      />
    </div>
  );
};

export default StudentsRatingList;