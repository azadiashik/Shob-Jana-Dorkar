// DEMO DATA ONLY: placeholder numbers, not market prices. Replaced by FastAPI in Phase 2.
export type Status = "demo" | "live" | "delayed" | "eod" | "latest_available" | "unavailable";
export interface Instrument { symbol:string; name:string; group:string; value:number; prev:number; source:string; status:Status; asOf:string }
const mk=(symbol:string,name:string,group:string,value:number,prev:number):Instrument=>({symbol,name,group,value,prev,source:"Demo placeholder",status:"demo",asOf:"n/a"});
export const instruments:Instrument[]=[
 mk("SPX","S&P 500","Equity",100,99),mk("NDX","NASDAQ Composite","Equity",100,101),mk("DJI","Dow Jones","Equity",100,100.5),
 mk("USDBDT","USD/BDT","Currency",100,99.5),mk("EURUSD","EUR/USD","Currency",100,100.2),
 mk("XAU","Gold","Commodity",100,98),mk("BRENT","Brent Crude","Commodity",100,102),
 mk("BTC","Bitcoin","Crypto",100,97),mk("ETH","Ethereum","Crypto",100,101),
 mk("US10Y","US 10Y Yield","Fixed income",100,99.8),
];
export const spark=(seed:number)=>Array.from({length:30},(_,i)=>({i,v:100+Math.sin((i+seed)/4)*3+i*0.05*(seed%3-1)}));
export const sections=["Overview","Global Markets","Bangladesh Economy","Currencies","Commodities","Stocks","Financial News","AI Analyst","Economic Analyzer","About"];
export const slug=(s:string)=>s==="Overview"?"/":"/"+s.toLowerCase().replace(/ /g,"-");
