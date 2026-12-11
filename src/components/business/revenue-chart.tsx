"use client";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { revenue } from "./data";

export default function RevenueChart() {
  return <div className="revenue-chart" role="img" aria-label="Revenue and contribution profit trends for June 1 to June 24, shown in thousands of Egyptian pounds.">
    <ResponsiveContainer width="100%" height="100%"><AreaChart data={revenue} margin={{ top: 10, right: 4, left: -26, bottom: 0 }}>
      <defs><linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D9A441" stopOpacity={0.2}/><stop offset="100%" stopColor="#D9A441" stopOpacity={0}/></linearGradient></defs>
      <CartesianGrid stroke="var(--line)" vertical={false} strokeDasharray="3 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:10,fill:"#73766F"}} interval={2} dy={8}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:"#73766F"}} tickFormatter={(v: number) => `${v}k`}/><Tooltip formatter={(value) => [`EGP ${value}k`]} contentStyle={{fontSize:12,border:"1px solid var(--line)",borderRadius:8,background:"var(--surface)"}}/><Area type="monotone" dataKey="sales" name="Net sales" stroke="#D9A441" strokeWidth={2.5} fill="url(#salesFill)"/><Area type="monotone" dataKey="profit" name="Contribution profit" stroke="#38845E" strokeWidth={2} fill="transparent"/>
    </AreaChart></ResponsiveContainer>
  </div>;
}
