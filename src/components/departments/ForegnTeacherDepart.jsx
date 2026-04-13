import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import VariablePie from "highcharts/modules/variable-pie";

const data = [
  { color: "#FF33A5FF" },
  { color: "#BCE215FF" },
  { color: "#33A1FF" },
  { color: "#F533FF" },
  { color: "#FF8C33FF" },
  { color: "#5733FF" },
  { color: "#FFB533" },
  { color: "#33FFB5" },
  { color: "#B533FF" },
  { color: "#FFA133" },
  { color: "#33B5FF" },
];
VariablePie(Highcharts);
const ForegnTeacherDepart = ({ departmentGlobal }) => {
  const newData = [];
  const localData = [2,2,2,1]
  for (let i = 0; i < departmentGlobal?.length; i++) {
    let newObj = {
      name: departmentGlobal[i]?.department_name,
      y: localData[i],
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
      text: `KAFEDRALAR BO‘YICHA XORIJIY PROFESSOR-O‘QITUVCHILAR SONI: ${departmentGlobal?.reduce(
        (sum, item) => sum + item.count,
        0
      )} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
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
      layout: "vertical",
      align: "right",
      verticalAlign: "middle",
      itemStyle: {
        fontWeight: "bold",
        fontSize: "14px",
      },
      symbolHeight: 12,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default ForegnTeacherDepart;
