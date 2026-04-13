import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import mapDataUzbekistan from "@highcharts/map-collection/countries/uz/uz-all.geo.json";
import HC_map from "highcharts/modules/map";

HC_map(Highcharts);

const MapRating = ({
  // regionGenderCountData
}) => {
  const localRegionGenderCountData = [
    { code: "1735", male: 60, female: 38, students: 98, name: "Qoraqalpog'iston" },
    { code: "1703", male: 45, female: 31, students: 76, name: "Andijon" },
    { code: "1706", male: 100, female: 53, students: 153, name: "Buxoro" },
    { code: "1708", male: 70, female: 46, students: 116, name: "Jizzax" },
    { code: "1710", male: 120, female: 45, students: 165, name: "Qashqadaryo" },
    { code: "1712", male: 60, female: 56, students: 116, name: "Navoiy" },
    { code: "1714", male: 70, female: 46, students: 116, name: "Namangan" },
    { code: "1718", male: 60, female: 31, students: 91, name: "Samarqand" },
    { code: "1722", male: 80, female: 36, students: 116, name: "Surxondaryo" },
    { code: "1724", male: 20, female: 21, students: 41, name: "Sirdaryo" },
    { code: "1727", male: 151, female: 82, students: 233, name: "Toshkent vil." },
    { code: "1730", male: 120, female: 39, students: 159, name: "Farg'ona" },
    { code: "1733", male: 24, female: 20, students: 44, name: "Xorazm" },
    { code: "1726", male: 180, female: 69, students: 249, name: "Toshkent shahar" },
  ];

  const baseMapData = [
    {
      "hc-key": "uz-qr",
      id: "1735",
      value1: 60,
      value2: 38,
      value3: 98,
      color: "#C70039",
      names: "Qoraqalpog'iston",
    },
    {
      "hc-key": "uz-an",
      id: "1703",
      value1: 45,
      value2: 31,
      value3: 76,
      color: "#3357FF",
      names: "Andijon",
    },
    {
      "hc-key": "uz-bu",
      id: "1706",
      value1: 100,
      value2: 53,
      value3: 153,
      color: "#900C3F",
      names: "Buxoro",
    },
    {
      "hc-key": "uz-ji",
      id: "1708",
      value1: 70,
      value2: 46,
      value3: 116,
      color: "#FF8C33",
      names: "Jizzax",
    },
    {
      "hc-key": "uz-qa",
      id: "1710",
      value1: 120,
      value2: 45,
      value3: 165,
      color: "#C70039",
      names: "Qashqadaryo",
    },
    {
      "hc-key": "uz-nw",
      id: "1712",
      value1: 60,
      value2: 56,
      value3: 116,
      color: "#FFC300",
      names: "Navoiy",
    },
    {
      "hc-key": "uz-ng",
      id: "1714",
      value1: 70,
      value2: 46,
      value3: 116,
      color: "#FF33A5",
      names: "Namangan",
    },
    {
      "hc-key": "uz-sa",
      id: "1718",
      value1: 60,
      value2: 31,
      value3: 91,
      color: "#FF5733",
      names: "Samarqand",
    },
    {
      "hc-key": "uz-su",
      id: "1722",
      value1: 80,
      value2: 36,
      value3: 116,
      color: "#581845",
      names: "Surxondaryo",
    },
    {
      "hc-key": "uz-si",
      id: "1724",
      value1: 20,
      value2: 21,
      value3: 41,
      color: "#FFC300",
      names: "Sirdaryo",
    },
    {
      "hc-key": "uz-ta",
      id: "1727",
      value1: 151,
      value2: 82,
      value3: 233,
      color: "#DAF7A6",
      names: "Toshkent vil.",
    },
    {
      "hc-key": "uz-fa",
      id: "1730",
      value1: 120,
      value2: 39,
      value3: 159,
      color: "#FF5733",
      names: "Farg'ona",
    },
    {
      "hc-key": "uz-kh",
      id: "1733",
      value1: 24,
      value2: 20,
      value3: 44,
      color: "#581845",
      names: "Xorazm",
    },
    {
      "hc-key": "uz-tk",
      id: "1726",
      value1: 180,
      value2: 69,
      value3: 249,
      color: "#33FF57",
      names: "Toshkent shahar",
    },
  ];

  /*
  const newFaculties = data.map((item) => {
    const matchingItem = regionGenderCountData.find(
      (element) => element.code == item.id
    );

    if (matchingItem) {
      return {
        ...item,
        value1: matchingItem.male,
        value2: matchingItem.female,
        value3: matchingItem.students,
        names: matchingItem.name || item.names,
        color: matchingItem.color || item.color,
      };
    }

    return item;
  });
  */

  const newFaculties = baseMapData.map((item) => {
    const matchingItem = localRegionGenderCountData.find(
      (element) => element.code === item.id
    );

    if (matchingItem) {
      return {
        ...item,
        value1: matchingItem.male,
        value2: matchingItem.female,
        value3: matchingItem.students,
        names: matchingItem.name || item.names,
      };
    }

    return item;
  });

  const options = {
    chart: {
      map: mapDataUzbekistan,
      height: 800,
    },
    title: {
      /*
      text: `TALABALARNING VILOYATLAR KESIMIDA SONI: ${regionGenderCountData?.reduce((sum, item) => sum + item.students, 0)} nafar`,
      */
      text: `TALABALARNING VILOYATLAR KESIMIDA SONI: 2213 nafar`,
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "bold",
      },
    },
    tooltip: {
      formatter: function () {
        return `
          <b style="color:#000;font-size:14px;padding-bottom:10px">${this.point.names}</b><br/>
          <span style="color:#000;">Barcha talabalar:</span> 
          <span style="color:#000;"> ${this.point.value3 ?? 0}</span><br/>
          <span style="color:#3357FF;">O‘g‘il talabalar:</span> 
          <span style="color:#3357FF;"> ${this.point.value1 ?? 0}</span><br/>
          <span style="color:#f00;">Qiz talabalar:</span> 
          <span style="color:#f00;"> ${this.point.value2 ?? 0}</span>
        `;
      },
    },
    mapNavigation: {
      enabled: false,
      buttonOptions: {
        verticalAlign: "bottom",
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
    colorAxis: {
      min: 0,
    },
    series: [
      {
        data: newFaculties,
        mapData: mapDataUzbekistan,
        joinBy: "hc-key",
        name: "O'zbekiston",
        states: {
          hover: {
            enabled: false,
          },
        },
        point: {
          events: {
            mouseOver: function () {
              if (this.graphic) {
                this.graphic.attr({
                  opacity: 0.7,
                });
              }
            },
            mouseOut: function () {
              if (this.graphic) {
                this.graphic.attr({
                  opacity: 1,
                });
              }
            },
          },
        },
        dataLabels: {
          enabled: true,
          format: "{point.names}",
          style: {
            fontSize: "10px",
            textOutline: "none",
          },
        },
      },
    ],
  };

  return (
    <div className="flex justify-center items-center border-[1px] border-[rgba(232, 232, 232, 1)] p-6 rounded-lg">
      <HighchartsReact
        highcharts={Highcharts}
        constructorType="mapChart"
        options={options}
      />
    </div>
  );
};

export default MapRating;