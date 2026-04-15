import svgPaths from "./svg-ysefmg6xha";

export default function Container() {
  return (
    <div className="content-stretch flex items-center relative size-full" data-name="Container">
      <div className="bg-[#f9fafb] flex-[1_0_0] h-[42px] min-h-px min-w-px relative rounded-[12px]" data-name="button">
        <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[12px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
          <div className="absolute left-[17px] size-[16px] top-[13px]" data-name="ArrowLeft">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="ArrowLeft">
                <path d={svgPaths.p203476e0} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </g>
            </svg>
          </div>
          <p className="-translate-x-1/2 absolute font-['Outfit:Medium',sans-serif] font-medium leading-[20px] left-[87.5px] text-[#6b7280] text-[14px] text-center top-[11px] whitespace-nowrap">Back to Search</p>
        </div>
      </div>
    </div>
  );
}