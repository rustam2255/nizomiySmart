import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import VariablePie from "highcharts/modules/variable-pie";

VariablePie(Highcharts);

const StudentsNation = ({
  // foreignLocalData
}) => {
  const localForeignLocalData = [
    { name: "Qozog‘iston", students_count: 8 },
    { name: "Qirg‘iziston", students_count: 5 },
    { name: "Tojikiston", students_count: 4 },
    { name: "Rossiya", students_count: 3 },
    { name: "Turkmaniston", students_count: 2 },
  ];

  const newData = [];

  /*
  for (let i = 0; i < foreignLocalData?.length; i++) {
    let newObj = {
      name: foreignLocalData[i]?.name,
      y: foreignLocalData[i]?.students_count,
    };
    newData.push(newObj);
  }
  */

  for (let i = 0; i < localForeignLocalData.length; i++) {
    let newObj = {
      name: localForeignLocalData[i].name,
      y: localForeignLocalData[i].students_count,
    };
    newData.push(newObj);
  }

  const total = localForeignLocalData.reduce(
    (sum, item) => sum + item.students_count,
    0
  );

  const options = {
    chart: {
      type: "variablepie",
      height: 500,
    },
    title: {
      /*
      text: `XORIJIY TALABALAR SONI: ${foreignLocalData?.reduce((sum, item) => sum + item.students_count, 0)} nafar`,
      */
      text: `XORIJIY TALABALAR SONI: ${total} nafar`,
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
        minPointSize: 70,
        innerSize: "50%",
        zMin: 0,
        name: "Talabalar",
        data: newData,
      },
    ],
    plotOptions: {
      variablepie: {
        cursor: "pointer",
        borderRadius: "20%",
        borderWidth: 1,
        dataLabels: {
          enabled: true,
          format: "{point.y}",
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
          distance: 20,
        },
        showInLegend: true,
      },
    },
    legend: {
      layout: "vertical",
      align: "left",
      verticalAlign: "bottom",
      labelFormatter: function () {
        return this.name + " - " + this.y;
      },
      itemStyle: {
        fontWeight: "bold",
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

export default StudentsNation;