import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const FacultyCountTeachers = ({
  facultyData = [
    {
      name: "Aniq fanlar oliy maktabi",
      y: 97,
    },
  ],
}) => {
  const options = {
    chart: {
      type: "pie",
      height: 500,
    },
    title: {
      /*
      text: `FAKULTETLAR BO'YICHA PROFESSOR-O'QITUVCHILAR SONI: ${facultyData?.reduce((sum, item) => sum + item.y, 0)} nafar`,
      */
      text: `FAKULTETLAR BO'YICHA PROFESSOR-O'QITUVCHILAR SONI: 97 nafar`,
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
        innerSize: "55%",
        data: facultyData,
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
            distance: -30,
            format: "{point.percentage:.0f}%",
            style: {
              fontSize: "0.9em",
            },
          },
        ],
        showInLegend: true,
      },
    },
    legend: {
      labelFormatter: function () {
        return this.name + " - " + this.y;
      },
      layout: "horizontal",
      verticalAlign: "bottom",
      itemStyle: {
        fontWeight: "400",
        fontSize: "12px",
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

export default FacultyCountTeachers;