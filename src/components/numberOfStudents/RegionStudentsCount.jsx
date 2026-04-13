import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const RegionStudentsCount = ({
  // dashboardStudentLocationOfStudy
}) => {
  /*
  console.log(dashboardStudentLocationOfStudy);
  */

  const localDashboardStudentLocationOfStudy = {
    students: 2213,
    Regions: [
      { region: "Hudud", "1_students_count": 0, "2_students_count": 0, "3_students_count": 0, "4_students_count": 0, "5_students_count": 0 },
      {
        region: "Toshkent shahri",
        "1_students_count": 210,
        "2_students_count": 190,
        "3_students_count": 150,
        "4_students_count": 110,
        "5_students_count": 25,
      },
      {
        region: "Toshkent viloyati",
        "1_students_count": 75,
        "2_students_count": 68,
        "3_students_count": 61,
        "4_students_count": 54,
        "5_students_count": 12,
      },
      {
        region: "Samarqand",
        "1_students_count": 52,
        "2_students_count": 48,
        "3_students_count": 41,
        "4_students_count": 33,
        "5_students_count": 8,
      },
      {
        region: "Farg‘ona",
        "1_students_count": 46,
        "2_students_count": 43,
        "3_students_count": 36,
        "4_students_count": 29,
        "5_students_count": 7,
      },
      {
        region: "Andijon",
        "1_students_count": 42,
        "2_students_count": 39,
        "3_students_count": 33,
        "4_students_count": 27,
        "5_students_count": 6,
      },
      {
        region: "Namangan",
        "1_students_count": 40,
        "2_students_count": 36,
        "3_students_count": 31,
        "4_students_count": 25,
        "5_students_count": 6,
      },
      {
        region: "Buxoro",
        "1_students_count": 28,
        "2_students_count": 24,
        "3_students_count": 21,
        "4_students_count": 18,
        "5_students_count": 4,
      },
      {
        region: "Qashqadaryo",
        "1_students_count": 25,
        "2_students_count": 23,
        "3_students_count": 20,
        "4_students_count": 16,
        "5_students_count": 4,
      },
      {
        region: "Surxondaryo",
        "1_students_count": 22,
        "2_students_count": 20,
        "3_students_count": 17,
        "4_students_count": 14,
        "5_students_count": 3,
      },
      {
        region: "Navoiy",
        "1_students_count": 21,
        "2_students_count": 18,
        "3_students_count": 16,
        "4_students_count": 13,
        "5_students_count": 3,
      },
      { region: "Jami", "1_students_count": 0, "2_students_count": 0, "3_students_count": 0, "4_students_count": 0, "5_students_count": 0 },
    ],
  };

  const region = [];
  const first = [];
  const second = [];
  const third = [];
  const fourth = [];
  const five = [];

  /*
  for (
    let i = 1;
    i < dashboardStudentLocationOfStudy?.Regions.length - 1;
    i++
  ) {
    region.push(dashboardStudentLocationOfStudy?.Regions[i].region);
    first.push(dashboardStudentLocationOfStudy?.Regions[i]["1_students_count"]);
    second.push(
      dashboardStudentLocationOfStudy?.Regions[i]["2_students_count"]
    );
    third.push(dashboardStudentLocationOfStudy?.Regions[i]["3_students_count"]);
    fourth.push(
      dashboardStudentLocationOfStudy?.Regions[i]["4_students_count"]
    );
    five.push(dashboardStudentLocationOfStudy?.Regions[i]["5_students_count"]);
  }
  */

  for (
    let i = 1;
    i < localDashboardStudentLocationOfStudy.Regions.length - 1;
    i++
  ) {
    region.push(localDashboardStudentLocationOfStudy.Regions[i].region);
    first.push(localDashboardStudentLocationOfStudy.Regions[i]["1_students_count"]);
    second.push(localDashboardStudentLocationOfStudy.Regions[i]["2_students_count"]);
    third.push(localDashboardStudentLocationOfStudy.Regions[i]["3_students_count"]);
    fourth.push(localDashboardStudentLocationOfStudy.Regions[i]["4_students_count"]);
    five.push(localDashboardStudentLocationOfStudy.Regions[i]["5_students_count"]);
  }

  const options = {
    chart: {
      type: "column",
      height: 520,
    },
    title: {
      /*
      text: `VILOYATLAR KESIMIDA TALABALAR SONI: ${dashboardStudentLocationOfStudy?.students} nafar`,
      */
      text: `VILOYATLAR KESIMIDA TALABALAR SONI: 2213 nafar`,
      align: "left",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
      },
    },
    xAxis: {
      categories: region,
      crosshair: true,
    },
    yAxis: {
      min: 0,
      title: {
        text: "Talabalar soni",
        style: {
          fontWeight: "bold",
        },
      },
    },
    tooltip: {
      formatter: function () {
        let s = `<span style="font-size:14px">${this.x}</span><table>`;
        let total = 0;

        this.points.forEach((point) => {
          total += point.y;
        });

        this.points.forEach((point) => {
          const percentage = total ? ((point.y / total) * 100).toFixed(1) : 0;
          s +=
            `<tr><td style="color:${point.series.color};padding:0">${point.series.name}: </td>` +
            `<td style="padding:0"><b>&nbsp;${point.y} ta (${percentage}%)</b></td></tr>`;
        });

        s +=
          `<tr style="font-weight:bold"><td>Umumiy: </td>` +
          `<td><b>&nbsp;${total}/${localDashboardStudentLocationOfStudy.students}, (${(
            (total / localDashboardStudentLocationOfStudy.students) *
            100
          ).toFixed(1)}%)</b></td></tr></table>`;

        return s;
      },
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      column: {
        borderRadius: "20%",
        pointPadding: 0.1,
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          style: {
            fontSize: "16px",
            fontWeight: "bold",
          },
          distance: 60,
        },
      },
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
    series: [
      {
        name: "1-kurs",
        data: first,
      },
      {
        name: "2-kurs",
        data: second,
      },
      {
        name: "3-kurs",
        data: third,
      },
      {
        name: "4-kurs",
        data: fourth,
      },
      {
        name: "5-kurs",
        data: five,
      },
    ],
  };

  return (
    <div className="border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default RegionStudentsCount;