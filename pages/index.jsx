import TableIndex from "@/components/TableIndex/TableIndex";
import MonthYearSelector from "@/components/MonthYearSelector/MonthYearSelector";
import FairnessSummaryCard from "@/components/Fairness/FairnessSummaryCard";
import TodayBoard from "@/components/Home/TodayBoard";
import dayjs from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TbWand } from "react-icons/tb";
import { useSelector } from "react-redux";
import { authProvider } from "src/authProvider";

export default function Home() {
  const { dateStore } = useSelector((state) => ({ ...state }));
  const [selectedMonth, setSelectedMonth] = useState(dateStore.month || dayjs().month());
  const [selectedYear, setSelectedYear] = useState(dateStore.year || dayjs().year());
  const currentUser = authProvider.getIdentity();

  useEffect(() => {
    if (currentUser?.id === undefined) {
      authProvider.logout();
      window.location.href = "/login";
    }
  })

  const handleMonthYearChange = (month, year) => {
    setSelectedMonth(month);
    setSelectedYear(year);
  };

  const monthTH = dayjs().month(selectedMonth).format("MMMM");
  const yearTH = (selectedYear + 543).toString();

  return (
    <div className="px-4 py-7 mx-auto max-w-6xl sm:px-6">
      {/* หัวข้อหน้า */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 items-baseline mb-6">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
          สรุปยอดตารางเวร
        </h1>
        <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-teal-800 rounded-full bg-teal-600/10 ring-1 ring-teal-600/20">
          {monthTH} พ.ศ. {yearTH}
        </span>
      </div>

      <section
        aria-labelledby="auto-schedule-announcement"
        className="mb-5 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:grid-cols-[auto_1fr_auto] sm:gap-x-4"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
          <TbWand size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 id="auto-schedule-announcement" className="font-bold leading-snug text-teal-900">
            เปิดใช้ระบบจัดตารางเวรอัตโนมัติแล้ว
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-teal-800">
            ระบบใช้ข้อมูลจองเวรและกติกาของหน่วยงานเพื่อร่างตารางให้ผู้ดูแลตรวจสอบก่อนบันทึก
          </p>
        </div>
        <Link
          href={currentUser?.isAdmin ? "/auto-schedule" : "/reservation"}
          className="btn-brand col-start-2 min-h-[44px] justify-self-start px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:col-start-3"
        >
          {currentUser?.isAdmin ? "เปิดหน้าจัดเวรอัตโนมัติ" : "จองเวรล่วงหน้า"}
        </Link>
      </section>

      {/* เลือกเดือน/ปี */}
      <div className="mb-5">
        <MonthYearSelector
          selectedMonth={selectedMonth}
          selectedYear={selectedYear}
          onMonthYearChange={handleMonthYearChange}
        />
      </div>

      {/* เวรของฉัน + เข้าเวรวันนี้ */}
      <div className="mb-5">
        <TodayBoard month={selectedMonth} year={selectedYear} />
      </div>

      {/* การ์ดสรุปความสมดุลภาระงานแบบย่อ */}
      <div className="mb-5">
        <FairnessSummaryCard month={selectedMonth} year={selectedYear} />
      </div>

      <TableIndex month={selectedMonth} year={selectedYear} />
    </div>
  );
}
