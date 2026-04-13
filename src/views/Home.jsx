import backgroundTUIT from "public/img/logo.png";
import departmentIcon1 from "public/icons/branch1.svg";
import departmentIcon2 from "public/icons/branch2.svg";
import departmentIcon3 from "public/icons/branch3.svg";
import backgroundTemporary from "public/img/facultyBackgroundTemporary.jfif";
import kifLogo from "public/img/amaliyfan.jpg";
import DashboardBranch from "../components/home/DashboardBranch";
import FacultyCard from "../components/home/FacultyCard";
import DashboardStatsCard from "../components/home/DashboardStatCard";
import { GetDashboardStatistic } from "../api/api";
import { useQuery } from "react-query";
import { useContext } from "react";
import { AllDataContext } from "../context/AllDataProvider";

const datas = {
  faculties: [
    {
      id: 1,
      banner: backgroundTemporary,
      color: "#325EA9DB",
      icon: kifLogo,
      name: "ANIQ FANLAR OLIY MAKTABI",
      departments: 4,
      teachers: 97,
      students: 2213,
    },
  ],
  branches: [
    {
      id: 1,
      icon: departmentIcon1,
      title: "ILMIY ISHLAR VA INNOVATSIYALAR",
      desc: "Lorem ipsum dolor sit amet consectetur. Neque sed tincidunt iaculis egestas pulvinar donec.",
      link: "#",
    },
    {
      id: 2,
      icon: departmentIcon2,
      title: "HUDUDIY O'QUV MUASSASALAR",
      desc: "Lorem ipsum dolor sit amet consectetur. Neque sed tincidunt iaculis egestas pulvinar donec.",
      // link: "/tuit-branches",
      link: "#",
    },
    {
      id: 3,
      icon: departmentIcon3,
      title: "TALABALARNING IJTIMOIY HOLATI",
      desc: "Lorem ipsum dolor sit amet consectetur. Neque sed tincidunt iaculis egestas pulvinar donec.",
      // link: "/social-status",
      link: "#",
    },
  ],
};

const Home = () => {
  const {
    // faculties,
    // setFaculties,
    statistic,
    setStatistic,
  } = useContext(AllDataContext);

  useQuery(["dashboard-statistic"], GetDashboardStatistic, {
    onSuccess(data) {
      setStatistic(data?.data);
    },
  });

  /*
  useQuery(["dashboard-faculties"], GetDashboardFaculties, {
    onSuccess({ data }) {
      const newFaculties = data.map((item) => {
        const matchingItem = datas.faculties.find(
          (element) => element.id == item.xmn_id
        );

        if (matchingItem) {
          return {
            ...item,
            icon: item.icon || matchingItem.icon,
            banner: item.banner || matchingItem.banner,
            color: matchingItem.color || item.color,
          };
        }

        return item;
      });
      setFaculties(newFaculties);
    },
  });
  */

  return (
    <div className="!z-4 py-14">
      <p className="inter text-5xl font-[600] mb-3"></p>
      <p className="inter text-[1.8rem] font-[500] leading-[1.95rem] mb-5">
        DUNYODA ILMDAN BOSHQA NAJOT YO'Q VA BO'LMAGAY
      </p>

      <div className="relative">
        <div className="absolute mx-auto w-[60%] h-auto !z-[-2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
          <img
            src={backgroundTUIT}
            alt="TUIT"
            className="w-full h-full object-fit object-center"
          />
        </div>

        <div className="py-8 flex items-center gap-6">
          <DashboardStatsCard dashboardStatistic={statistic} />
        </div>

        <p className="mt-4 text-[2rem] font-[700]">Fakultetlar</p>
        <div className="py-8 grid grid-cols-3 justify-between gap-6">
          {datas.faculties.map((faculty) => (
            <FacultyCard key={faculty.id} {...faculty} />
          ))}
        </div>
      </div>

      <p className="mt-4 text-[2rem] font-[700]">Bo&apos;limlar</p>
      <div className="py-8 grid grid-cols-3 justify-between gap-6">
        {datas.branches.map((branch) => (
          <DashboardBranch key={branch.id} {...branch} />
        ))}
      </div>
    </div>
  );
};

export default Home;