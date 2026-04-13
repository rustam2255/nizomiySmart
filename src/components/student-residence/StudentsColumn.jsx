import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const StudentsColumn = ({
  // studentGender
}) => {
  const localStudentGender = [
    {
      name: "TTJ",
      male: 600,
      female: 467,
    },
    {
      name: "Ijarada",
      male: 320,
      female: 231,
    },
    {
      name: "Qarindoshinikida",
      male: 345,
      female: 208,
    },
    {
      name: "O‘z uyida",
      male: 347,
      female: 212,
    },
  ];

  const names = [];
  const male = [];
  const female = [];

  /*
  for (let i = 0; i < studentGender?.length; i++) {
    names.push(studentGender[i].name);
    male.push(studentGender[i].male);
    female.push(studentGender[i].female);
  }
  */

  for (let i = 0; i < localStudentGender.length; i++) {
    names.push(localStudentGender[i].name);
    male.push(localStudentGender[i].male);
    female.push(localStudentGender[i].female);
  }

  let sum =
    male.reduce((sum, item) => sum + item, 0) +
    female.reduce((sum, item) => sum + item, 0);

  const options = {
    chart: {
      type: "column",
      height: 500,
    },
    title: {
      /*
      text: `TALABALARNING TURAR JOYI BO‘YICHA SONI: ${sum} nafar`,
      */
      text: `TALABALARNING TURAR JOYI BO‘YICHA SONI: ${sum} nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: names,
      crosshair: true,
      labels: {
        style: {
          fontWeight: "bold",
        },
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: "",
        style: {
          fontWeight: "bold",
        },
      },
    },
    tooltip: {
      headerFormat:
        '<span style="font-size:14px;margin-bottom:5px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>&nbsp; {point.y} ta</b></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    legend: {
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom",
      itemStyle: {
        fontWeight: "bold",
        fontSize: "16px",
      },
      symbolHeight: 12,
    },
    plotOptions: {
      column: {
        borderRadius: "20%",
        dataLabels: {
          enabled: true,
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
          distance: 60,
        },
        pointPadding: 0.14,
        borderWidth: 0,
      },
    },
    series: [
      {
        name: "Qiz bola talabalar soni",
        data: male,
        color: "#2CAFFEFF",
      },
      {
        name: "O'g'il bola talabalar soni",
        data: female,
        color: "#F87171",
      },
    ],
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default StudentsColumn;