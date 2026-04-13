import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import VariablePie from "highcharts/modules/variable-pie";

VariablePie(Highcharts);

const localMeta = [
  { name: "Temir daftar", z: 150, color: "#ff6b6b" },
  { name: "Ayollar daftari", z: 150, color: "#ffe66d" },
  { name: "Yoshlar daftari", z: 150, color: "#4dabf5" },
  { name: "Ijtimoiy himoya reestri", z: 150, color: "#38c172" },
  { name: "Nogironligi bor", z: 150, color: "#9b59b6" },
  { name: "Chin yetim", z: 150, color: "#A29FB2FF" },
  { name: "Mehribonlik uyi", z: 150, color: "#FF33F5" },
];

const RatingSocialStatus = ({
  // socialStatusData
}) => {
  const localSocialStatusData = [
    { name: "Temir daftar", students: 6 },
    { name: "Ayollar daftari", students: 30 },
    { name: "Yoshlar daftari", students: 25 },
    { name: "Ijtimoiy himoya reestri", students: 13 },
    { name: "Nogironligi bor", students: 38 },
    { name: "Chin yetim", students: 8 },
    { name: "Mehribonlik uyi", students: 4 },
  ];

  const newData = [];

  /*
  for (let i = 0; i < socialStatusData?.length; i++) {
    let newObj = {
      name: socialStatusData[i]?.name,
      y: socialStatusData[i]?.students,
      z: data[i].z,
      color: data[i].color,
    };
    newData.push(newObj);
  }
  */

  for (let i = 0; i < localSocialStatusData.length; i++) {
    let newObj = {
      name: localSocialStatusData[i].name,
      y: localSocialStatusData[i].students,
      z: localMeta[i]?.z || 150,
      color: localMeta[i]?.color || "#4dabf5",
    };
    newData.push(newObj);
  }

  const total = localSocialStatusData.reduce(
    (sum, item) => sum + item.students,
    0
  );

  const options = {
    chart: {
      type: "variablepie",
      height: 500,
    },
    title: {
      /*
      text: `TALABALARNING IJTIMOIY HOLATI BO‘YICHA TAQSIMOTI: ${socialStatusData?.reduce((sum, item) => sum + item.students, 0)} nafar`,
      */
      text: `TALABALARNING IJTIMOIY HOLATI BO‘YICHA TAQSIMOTI: ${total} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    tooltip: {
      headerFormat: "",
      pointFormat:
        '<span style="color:{point.color}">\u25CF</span> <b>{point.name}</b><br/>' +
        "Soni: <b>{point.y}</b><br/>" +
        "Foizi: <b>{point.percentage:.1f}%</b><br/>",
    },
    series: [
      {
        minPointSize: 10,
        innerSize: "40%",
        zMin: 0,
        name: "Talabalar",
        data: newData,
      },
    ],
    plotOptions: {
      variablepie: {
        cursor: "pointer",
        borderRadius: "15%",
        borderWidth: 5,
        dataLabels: {
          enabled: true,
          format: "{point.y}",
          style: {
            fontSize: "18px",
            fontWeight: "bold",
          },
          distance: 14,
        },
        showInLegend: true,
      },
    },
    legend: {
      layout: "vertical",
      align: "right",
      verticalAlign: "bottom",
      itemStyle: {
        fontSize: "14px",
      },
      symbolHeight: 12,
    },
    credits: {
      enabled: false,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default RatingSocialStatus;