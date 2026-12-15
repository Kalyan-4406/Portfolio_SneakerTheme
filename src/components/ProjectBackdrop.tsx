export default function ProjectBackdrop({ id }: { id: string }) {
  return <svg className="project-backdrop" viewBox="0 0 1200 1100" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    {id === 'santaverse' ? <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M-50 160Q180-30 420 110T900 100T1350 120M-50 205Q190 15 430 155T910 145T1350 165" />
      <path d="m955 205-85 120h45l-75 110h50l-80 125h290l-80-125h50l-75-110h45Zm-18 355v65h36v-65" />
      <path d="m710 575 80-65 80 65v105H710Zm0 0h160m-115 105v-60h35v60m-75-85h20v20h-20m90-20h20v20h-20M1000 725h140v120h-140Zm-10-25h160v25H990m80-25v145m0-145c-75 0-60-65-25-42l25 42c75 0 60-65 25-42Z" />
      {[[690,245],[1090,410],[555,590],[950,90],[1140,950]].map(([x,y]) => <path key={`${x}-${y}`} d={`M${x-14} ${y}h28m-14-14v28m-10-24 20 20m0-20-20 20`} />)}
    </g> : id === 'vaakmitra' ? <g fill="none" stroke="currentColor" strokeWidth="2">
      {[0, 45, 90, 135, 180, 225].map(offset => <path key={offset} transform={`translate(0 ${offset})`} d="M-100 95 C70 95 65 50 145 50 S200 210 250 210 S300 5 350 5 S410 175 460 175 S520 50 590 50 S650 120 730 120 S850 70 940 70 S1010 170 1100 170 S1200 95 1300 95" />)}
      <circle cx="1050" cy="720" r="170" /><circle cx="1050" cy="720" r="115" /><path d="M995 660v100a55 55 0 0 0 110 0V660M1050 815v55m-35 0h70" />
    </g> : id === 'immunograph' ? <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m700 80 150 85v175l-150 85-150-85V165Zm150 85 150-85 150 85v175l-150 85-150-85m-150 85v175l150 85 150-85V425m-450-85-150 85v175l150 85 150-85" />
      {[[700,80],[850,165],[850,340],[700,425],[550,340],[550,165],[1000,80],[1150,165],[1000,425],[700,600],[850,685],[1000,600],[400,425],[400,600],[550,685]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" />)}
    </g> : id === 'living-docs' ? <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="690" y="75" width="345" height="490" rx="5" /><rect x="720" y="105" width="345" height="490" rx="5" /><path d="M775 185h220m-220 35h165m-165 90h220m-220 35h220m-220 35h160m-160 90h220m-220 35h130M655 640v75h220v65M875 715h210v65" />
      <path d="m810 250-30 20 30 20m150-40 30 20-30 20m-65-47-20 52" /><rect x="755" y="780" width="240" height="95" rx="5" /><rect x="1015" y="780" width="150" height="95" rx="5" />
    </g> : id === 'smart-trolley' ? <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="680" y="150" width="220" height="210" rx="14" /><rect x="725" y="195" width="130" height="120" rx="3" />
      {[0, 35, 70, 105, 140].map(offset => <g key={offset}><path d={`M${720+offset} 150V${80-offset/3}H${1000+offset}`} /><path d={`M${720+offset} 360V${460+offset}H${400+offset}`} /></g>)}
      <path d="M680 205H590v-75H470m210 130H520v100H380m520-155h150v250h100M610 660h80l50 160h210l55-125H715m40 180a18 18 0 1 0 1 0m175 0a18 18 0 1 0 1 0" />
      <circle cx="470" cy="130" r="10" /><circle cx="380" cy="360" r="10" /><circle cx="1150" cy="455" r="10" />
    </g> : <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M820 155c0-70 105-70 105-10 0 35-52 40-52 75v25l220 145c20 13 10 35-12 35H665c-22 0-32-22-12-35l220-145" />
      <path d="m690 570 95-50 80 55 80-55 95 50 70 140-105 55-35-65v240H760V700l-35 65-105-55Z" />
      <path d="M590 75h-70v70m610-70h70v70M590 1010h-70v-70m610 70h70v-70" /><circle cx="1140" cy="550" r="75" /><path d="M1065 550h150m-75-75v150" />
    </g>}
  </svg>
}
