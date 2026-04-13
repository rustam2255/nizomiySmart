import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import VariablePie from "highcharts/modules/variable-pie";

const departmentLocale = [
  { department_name: "Matematika", teachers_count: 29 },
  { department_name: "Fizika", teachers_count: 23 },
  { department_name: "Axborot texnologiyalari va tizimlari", teachers_count: 27 },
  { department_name: "Aniq fanlar", teachers_count: 18 },
];
const numberTeachers = [
  { id: 1, count: 29 }, 
  { id: 2, count: 23 }, 
  { id: 3, count: 27 }, 
  { id: 4, count: 18 }, 
];
const data = [
  { color: "#FF8C33" },
  { color: "#FF3333" },
  { color: "#33A1FF" },
  { color: "#F533FF" },
  { color: "#33FF33" },
  { color: "#5733FF" },
  { color: "#FFB533" },
  { color: "#33FFB5" },
  { color: "#B533FF" },
  { color: "#FFA133" },
  { color: "#33B5FF" },
];

VariablePie(Highcharts);
const TeacherCountDepart = () => {
  const newData = [];
  
  for (let i = 0; i < departmentLocale?.length; i++) {
    let newObj = {
      id: numberTeachers[i].id,
      name: departmentLocale[i]?.department_name,
      y: numberTeachers[i].count,
      color: data[i].color,
    };
    newData.push(newObj);
  }
  const options = {
    chart: {
      type: "variablepie",
      height: "45%",
    },
    title: {
      text: `Kafedralar kesimida asosiy shtatdagi professor-o‘qituvchilar soni`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
        textTransform: "uppercase",
      },
    },
    tooltip: {
      headerFormat: "",
      pointFormat:
        '<span style="color:{point.color}">\u25CF</span> <b> {point.name}</b><br/>' +
        "Soni: <b>{point.y}</b><br/>" +
        "Foizi: <b>{point.percentage:.1f}%</b><br/>",
    },
    series: [
      {
        minPointSize: 70,
        innerSize: "40%",
        zMin: 0,
        name: "teachers",
        data: newData,
      },
    ],
    plotOptions: {
      variablepie: {
        cursor: "pointer",
        borderRadius: "8%",
        borderWidth: 8,
        dataLabels: {
          enabled: true,
            allowOverlap: true,
          format: "{point.y}",
          style: {
            fontSize: "18px",
            fontWeight: "bold",
          },
          distance: 20,
        },
        showInLegend: true,
      },
    },
    legend: {
      layout: "horizontal",
      align: "right",
      verticalAlign: "middle",
      itemStyle: {
        fontWeight: "bold",
        fontSize: "14px",
      },
      symbolHeight: 12,
    },
  };
   const totalTeachers = departmentLocale.reduce(
    (sum, item) => sum + item.teachers_count,
    0
  );

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg relative">
      <HighchartsReact highcharts={Highcharts} options={options} />
      <div className="absolute bottom-5 right-5">
        <p className="text-[#505050] font-bold text-lg">Jami: {totalTeachers}  nafar</p>
      </div>
    </div>
  );
};

export default TeacherCountDepart;
