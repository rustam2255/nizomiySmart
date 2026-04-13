import { Tabs } from "antd";
import ColumnDepart from "../components/departments/ColumnDepart";
import ForegnTeacherDepart from "../components/departments/ForegnTeacherDepart";
import TeacherCountDepart from "../components/departments/TeacherCountDepart";
import { useNavigate } from "react-router-dom";
import DepartmentTab from "../components/departments/DepartmentTab";
import DepartNameCard from "../components/departments/DepartNameCard";
// import { useQuery } from "react-query";
// import {
//   FacultyDepartmentsAddentionalInfo,
//   FacultyDepartmentsLabaratories,
//   FacultyDepartmentsTeacherPositions,
//   FacultyDepartmentsTeachersCount,
//   FacultyDepartmentsTeachersEmploymentForm,
//   FacultyDepartmentsTeachersGenders,
//   FacultyTeacherDepartmentAcademicPercentage,
//   FacultyTeacherDepartmentGlobal,
// } from "../api/api";
import { useEffect, useMemo, useState } from "react";

const { TabPane } = Tabs;

const number_Teachers = [
  { id: 1, count: 29 },
  { id: 2, count: 23 },
  { id: 3, count: 27 },
  { id: 4, count: 18 },
];

const colors = [
  { id: 1, bg: "#E8FCE8", color: "#48C048" },
  { id: 2, bg: "#f3cafd", color: "#A105C4" },
  { id: 3, bg: "#2469FF1A", color: "#2469FF" },
  { id: 4, bg: "#FFA1341A", color: "#FFA134" },
  { id: 5, bg: "#FF34DB1A", color: "#FF34DB" },
  { id: 6, bg: "#E5FBFF", color: "#48C0FF" },
  { id: 7, bg: "#FFECEC", color: "#FF4848" },
];

const localFallbackTabs = [
  { key: "1", title: "Algebra va analiz" },
  { key: "2", title: "Amaliy matematika" },
  { key: "3", title: "Fizika" },
  { key: "4", title: "Axborot texnologiyalari" },
];

const localDepartmentsTeachersCount = [
  { department_name: "Algebra va analiz" },
  { department_name: "Amaliy matematika" },
  { department_name: "Fizika" },
  { department_name: "Axborot texnologiyalari" },
];

const localDepartmentAcademicPercentage = {
  faculty_name: "Aniq fanlar oliy maktabi",
  departments: [
    { name: "Algebra va analiz", percentage: 56 },
    { name: "Amaliy matematika", percentage: 49 },
    { name: "Fizika", percentage: 52 },
    { name: "Axborot texnologiyalari", percentage: 47 },
  ],
};

const localDepartmentGlobal = [
  {
    name: "Xorijiy professor-o‘qituvchilar",
    count: 4,
  },
  {
    name: "Mahalliy professor-o‘qituvchilar",
    count: 93,
  },
];

const localDepartmentByTab = {
  "1": {
    addentionalInfo: {
      department_name: "Algebra va analiz",
      room_count: 6,
      subject_count: 14,
      teacher_count: 29,
    },
    teacherPositions: [
      { position: "Professor", count: 4 },
      { position: "Dotsent", count: 8 },
      { position: "Katta o‘qituvchi", count: 9 },
      { position: "O‘qituvchi", count: 8 },
    ],
    labaratories: [
      { name: "Matematika laboratoriyasi", count: 2 },
      { name: "Hisoblash markazi", count: 1 },
    ],
    teachersEmploymentForm: {
      full: 18,
      internal_main: 4,
      internal_adjunct: 3,
      external_adjunct: 2,
      hourly: 2,
    },
    teachersEmploymentGenders: {
      male: 17,
      female: 12,
    },
  },
  "2": {
    addentionalInfo: {
      department_name: "Amaliy matematika",
      room_count: 5,
      subject_count: 11,
      teacher_count: 23,
    },
    teacherPositions: [
      { position: "Professor", count: 3 },
      { position: "Dotsent", count: 6 },
      { position: "Katta o‘qituvchi", count: 7 },
      { position: "O‘qituvchi", count: 7 },
    ],
    labaratories: [
      { name: "Modellashtirish laboratoriyasi", count: 1 },
      { name: "Algoritmlar laboratoriyasi", count: 1 },
    ],
    teachersEmploymentForm: {
      full: 15,
      internal_main: 3,
      internal_adjunct: 2,
      external_adjunct: 2,
      hourly: 1,
    },
    teachersEmploymentGenders: {
      male: 13,
      female: 10,
    },
  },
  "3": {
    addentionalInfo: {
      department_name: "Fizika",
      room_count: 4,
      subject_count: 10,
      teacher_count: 27,
    },
    teacherPositions: [
      { position: "Professor", count: 4 },
      { position: "Dotsent", count: 7 },
      { position: "Katta o‘qituvchi", count: 8 },
      { position: "O‘qituvchi", count: 8 },
    ],
    labaratories: [
      { name: "Optika laboratoriyasi", count: 1 },
      { name: "Elektronika laboratoriyasi", count: 2 },
    ],
    teachersEmploymentForm: {
      full: 17,
      internal_main: 4,
      internal_adjunct: 3,
      external_adjunct: 2,
      hourly: 1,
    },
    teachersEmploymentGenders: {
      male: 16,
      female: 11,
    },
  },
  "4": {
    addentionalInfo: {
      department_name: "Axborot texnologiyalari",
      room_count: 6,
      subject_count: 13,
      teacher_count: 18,
    },
    teacherPositions: [
      { position: "Professor", count: 2 },
      { position: "Dotsent", count: 5 },
      { position: "Katta o‘qituvchi", count: 6 },
      { position: "O‘qituvchi", count: 5 },
    ],
    labaratories: [
      { name: "Dasturlash laboratoriyasi", count: 2 },
      { name: "Tarmoq laboratoriyasi", count: 1 },
    ],
    teachersEmploymentForm: {
      full: 10,
      internal_main: 3,
      internal_adjunct: 2,
      external_adjunct: 2,
      hourly: 1,
    },
    teachersEmploymentGenders: {
      male: 10,
      female: 8,
    },
  },
};

const Departments = ({ newTabData = localFallbackTabs }) => {
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const safeTabs =
    Array.isArray(newTabData) && newTabData.length > 0
      ? newTabData
      : localFallbackTabs;

  const activeTab = params.get("department") || String(safeTabs[0]?.key || "1");

  const [facultyData, setFacultyData] = useState([]);
  const [tabData, setTabData] = useState([]);

  const onTabChange = (key) => {
    params.set("department", key);
    navigate({ search: params.toString() });
  };

  /*
  const { id } = useParams();

  const { data: departmentLocale } = useQuery(
    ["FacultyDepartmentsTeachersCount", id],
    () => FacultyDepartmentsTeachersCount(id),
    {
      onSuccess({ data: data }) {
        const newData = [];
        for (let i = 0; i < data?.length; i++) {
          let newObj = {
            id: colors[i].id,
            name: data[i]?.department_name,
            number: number_Teachers[i].count,
            bg: colors[i].bg,
            color: colors[i].color,
          };
          newData.push(newObj);
        }
        setFacultyData(newData);
      },
    }
  );

  const { data: departmentGlobal } = useQuery(
    ["FacultyTeacherDepartmentGlobal", id],
    () => FacultyTeacherDepartmentGlobal(id)
  );
  const { data: departmentAcademicPercentage } = useQuery(
    ["FacultyTeacherDepartmentAcademicPercentage", id],
    () => FacultyTeacherDepartmentAcademicPercentage(id)
  );
  const { data: addentionalInfo } = useQuery(
    ["FacultyDepartmentsAddentionalInfo", activeTab],
    () => FacultyDepartmentsAddentionalInfo(activeTab)
  );
  const { data: teacherPositions } = useQuery(
    ["FacultyDepartmentsTeacherPositions", activeTab],
    () => FacultyDepartmentsTeacherPositions(activeTab)
  );
  const { data: labaratories } = useQuery(
    ["FacultyDepartmentsLabaratories", activeTab],
    () => FacultyDepartmentsLabaratories(activeTab)
  );
  const { data: teachersEmploymentForm } = useQuery(
    ["FacultyDepartmentsTeachersEmploymentForm", activeTab],
    () => FacultyDepartmentsTeachersEmploymentForm(activeTab)
  );
  const { data: teachersEmploymentGenders } = useQuery(
    ["FacultyDepartmentsTeachersGenders", activeTab],
    () => FacultyDepartmentsTeachersGenders(activeTab)
  );
  */

  const departmentLocale = { data: localDepartmentsTeachersCount };
  const departmentGlobal = { data: localDepartmentGlobal };
  const departmentAcademicPercentage = { data: localDepartmentAcademicPercentage };
  const addentionalInfo = { data: localDepartmentByTab[activeTab]?.addentionalInfo };
  const teacherPositions = { data: localDepartmentByTab[activeTab]?.teacherPositions };
  const labaratories = { data: localDepartmentByTab[activeTab]?.labaratories };
  const teachersEmploymentForm = {
    data: localDepartmentByTab[activeTab]?.teachersEmploymentForm,
  };
  const teachersEmploymentGenders = {
    data: localDepartmentByTab[activeTab]?.teachersEmploymentGenders,
  };

  useEffect(() => {
    const newData = [];
    for (let i = 0; i < departmentLocale?.data?.length; i++) {
      let newObj = {
        id: colors[i]?.id || i + 1,
        name: departmentLocale.data[i]?.department_name,
        number: number_Teachers[i]?.count || 0,
        bg: colors[i]?.bg || "#E8FCE8",
        color: colors[i]?.color || "#48C048",
      };
      newData.push(newObj);
    }
    setFacultyData(newData);
  }, [activeTab]);

  useEffect(() => {
    const updatedTabData = safeTabs.map((tab) => ({
      ...tab,
      content: (
        <DepartmentTab
          key={activeTab}
          teachersEmploymentGenders={teachersEmploymentGenders?.data}
          teachersEmploymentForm={teachersEmploymentForm?.data}
          addentionalInfo={addentionalInfo?.data}
          labaratories={labaratories?.data}
          teacherPositions={teacherPositions?.data}
        />
      ),
    }));
    setTabData(updatedTabData);
  }, [
    safeTabs,
    activeTab,
    teachersEmploymentGenders?.data,
    teachersEmploymentForm?.data,
    addentionalInfo?.data,
    labaratories?.data,
    teacherPositions?.data,
  ]);

  const totalTeachers = useMemo(
    () => facultyData?.reduce((sum, item) => sum + item.number, 0),
    [facultyData]
  );

  return (
    <div className="py-16">
      <ColumnDepart
        departmentAcademicPercentage={departmentAcademicPercentage?.data}
      />

      <div className="grid grid-cols-2 gap-6 my-12">
        <ForegnTeacherDepart departmentGlobal={departmentGlobal?.data} />
        <TeacherCountDepart departmentLocale={departmentLocale?.data} />
      </div>

      <h1 className="text-2xl font-semibold mt-12 mb-5 text-center">
        Fakultetdagi asosiy shtatdagi professor-o‘qituvchilar soni: {totalTeachers} nafar
      </h1>

      <div className="flex gap-6 mb-12 justify-center">
        {facultyData.map((item) => {
          return <DepartNameCard key={item.id} item={item} />;
        })}
      </div>

      <Tabs
        type="line"
        tabBarGutter={50}
        tabBarStyle={{
          width: "100%",
        }}
        activeKey={activeTab}
        onChange={onTabChange}
      >
        {tabData.map((tab) => (
          <TabPane
            tab={
              <p
                style={{
                  textTransform: "uppercase",
                  fontSize: "16px",
                  fontWeight: "500",
                }}
              >
                {tab.title}
              </p>
            }
            key={tab.key}
          >
            {tab.content}
          </TabPane>
        ))}
      </Tabs>
    </div>
  );
};

export default Departments;