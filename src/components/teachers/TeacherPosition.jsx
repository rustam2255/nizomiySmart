import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const TeacherPosition = ({
  // teacherPosition
  teacherPosition = [
    { position: "Professor", count: 12 },
    { position: "Dotsent", count: 18 },
    { position: "Katta o‘qituvchi", count: 24 },
    { position: "O‘qituvchi", count: 28 },
    { position: "Stajyor", count: 15 },
  ],
}) => {
  const newData = [];

  for (let i = 0; i < teacherPosition.length; i++) {
    let newObj = {
      name: teacherPosition[i]?.position,
      y: teacherPosition[i]?.count,
    };
    newData.push(newObj);
  }

  const options = {
    chart: {
      type: "pie",
    },
    title: {
      /*
      text: `ASOSIY SHTATDAGI PROFESSOR-O‘QITUVCHILAR UMUMIY SONI: ${teacherPosition?.reduce((sum, item) => sum + item.count, 0)} nafar`,
      */
      text: `ASOSIY SHTATDAGI PROFESSOR-O‘QITUVCHILAR UMUMIY SONI: 97 nafar`,
      align: "left",
      style: {
        fontSize: "15px",
        fontWeight: "bold",
      },
    },
    tooltip: {
      pointFormat:
        "{series.name}: <b>{point.percentage:.0f}%</b></br>Soni: <b>{point.y} ta</b>",
    },
    series: [
      {
        name: "Foizda",
        colorByPoint: true,
        innerSize: "45%",
        data: newData,
      },
    ],
    plotOptions: {
      series: {
        allowPointSelect: true,
        cursor: "pointer",
        borderRadius: 8,
        dataLabels: [
          {
            enabled: true,
            distance: 20,
            format: "{point.name}",
          },
          {
            enabled: true,
            distance: -25,
            format: "{point.percentage:.0f}%",
            style: {
              fontSize: "0.8em",
              color: "white",
            },
          },
        ],
        showInLegend: true,
      },
    },
    legend: {
      align: "right",
      layout: "vertical",
      labelFormatter: function () {
        return this.name + " - " + this.y;
      },
      verticalAlign: "bottom",
      itemStyle: {
        fontSize: "12px",
      },
      symbolHeight: 10,
    },
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default TeacherPosition;