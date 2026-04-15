function Container2() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#99a1af] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container3() {
  return <div className="bg-[#99a1af] flex-[1_0_0] h-[40px] min-h-px min-w-px rounded-[4px]" data-name="Container" />;
}

function Container1() {
  return (
    <div className="h-[40px] relative shrink-0 w-[180px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[40px] relative rounded-[33554400px] shrink-0 w-[672px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container9() {
  return <div className="bg-[#d1d5dc] rounded-[33554400px] shrink-0 size-[24px]" data-name="Container" />;
}

function Container10() {
  return <div className="bg-[#99a1af] flex-[1_0_0] h-[24px] min-h-px min-w-px rounded-[4px]" data-name="Container" />;
}

function Container8() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[10px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[13px] py-px relative size-full">
          <Container9 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-[250px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Container6 />
        <Container7 />
        <Container8 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex h-[50px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex flex-col h-[91px] items-start left-0 pb-px pt-[20px] px-[48px] top-0 w-[1652px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-b border-solid inset-0 pointer-events-none" />
      <Container />
    </div>
  );
}

function Container12() {
  return <div className="bg-[#99a1af] h-[20px] rounded-[4px] shrink-0 w-[80px]" data-name="Container" />;
}

function Container13() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[96px]" data-name="Container" />;
}

function Container14() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[112px]" data-name="Container" />;
}

function Container15() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[128px]" data-name="Container" />;
}

function Container16() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[80px]" data-name="Container" />;
}

function Container17() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[160px]" data-name="Container" />;
}

function Container18() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[112px]" data-name="Container" />;
}

function Container19() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[128px]" data-name="Container" />;
}

function Container20() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[112px]" data-name="Container" />;
}

function Container21() {
  return <div className="bg-[#d1d5dc] h-[20px] rounded-[4px] shrink-0 w-[96px]" data-name="Container" />;
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[32px] h-[20px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
      <Container14 />
      <Container15 />
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
      <Container20 />
      <Container21 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute content-stretch flex flex-col h-[61px] items-start left-0 pb-px pt-[20px] px-[48px] top-[91px] w-[1652px]" data-name="Navigation">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-b border-solid inset-0 pointer-events-none" />
      <Container11 />
    </div>
  );
}

export default function HeaderAndMenusLayout() {
  return (
    <div className="bg-white relative size-full" data-name="Header and Menus Layout">
      <Header />
      <Navigation />
    </div>
  );
}