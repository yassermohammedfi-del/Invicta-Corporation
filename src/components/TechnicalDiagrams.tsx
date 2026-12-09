import React from 'react';
import { Language } from '../contexts/AppContext.tsx';
import { ZoomableBox } from './ZoomableBox.tsx';

export const VacuumTubeDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 1.1' : 'Diagram 1.1'}
    title={lang === 'ar' ? 'مخطط الصمام المفرغ الحراري' : 'Thermionic Vacuum Tube Schematic'}
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <svg
      viewBox="0 0 460 240"
      className="h-auto w-full"
      role="img"
      aria-label={lang === 'ar' ? 'مخطط الصمام المفرغ الحراري' : 'Thermionic Vacuum Tube Schematic'}
    >
      <rect
        x="20"
        y="16"
        width="420"
        height="208"
        rx="2"
        className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        strokeWidth="1.2"
      />
      {/* Glass Vacuum Envelope */}
      <rect
        x="150"
        y="34"
        width="160"
        height="170"
        rx="74"
        className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#40566B]"
        strokeWidth="1.8"
      />
      {/* Anode Plate */}
      <rect x="180" y="64" width="100" height="16" rx="2" className="fill-[#40566B]" />
      <text x="230" y="75" textAnchor="middle" className="fill-white text-[9.5px] font-mono">
        Anode Plate (+HV)
      </text>
      {/* Control Grid */}
      <line x1="184" y1="108" x2="276" y2="108" stroke="#78918A" strokeWidth="2.2" strokeDasharray="8 6" />
      <text x="366" y="112" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[10px] font-mono">
        Control Grid
      </text>
      <line x1="278" y1="108" x2="322" y2="108" stroke="#78918A" strokeWidth="1.2" />

      {/* Heated Cathode / Filament */}
      <polyline
        points="196,158 206,144 218,158 230,144 242,158 254,144 264,158"
        fill="none"
        stroke="#C18B61"
        strokeWidth="2.8"
      />
      <circle cx="230" cy="148" r="24" fill="#C18B61" fillOpacity="0.16" />
      {/* Electron Flow Arrows */}
      <line x1="210" y1="136" x2="210" y2="88" stroke="#C18B61" strokeWidth="1.4" strokeDasharray="3 3" />
      <line x1="250" y1="136" x2="250" y2="88" stroke="#C18B61" strokeWidth="1.4" strokeDasharray="3 3" />

      <text x="230" y="182" textAnchor="middle" className="fill-[#C18B61] text-[10px] font-mono font-bold">
        Heated Filament (Constant Heat Loss)
      </text>
      <text x="84" y="94" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        ENIAC 1945
      </text>
      <text x="84" y="110" textAnchor="middle" className="fill-[#C18B61] text-[10px] font-mono font-bold">
        17,468 Tubes
      </text>
      <text x="84" y="126" textAnchor="middle" className="fill-[#40566B] dark:fill-[#EAE6DD] text-[10px] font-mono">
        ~150 kW · ~30 J/op
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] me-1.5">
        {lang === 'ar' ? 'مخطط توضيحي 1.1' : 'Diagram 1.1'}
      </span>
      {lang === 'ar'
        ? 'آلية عمل الصمام المفرغ: يتطلب تسخين فتيل حراري باستمرار لإطلاق الإلكترونات عبر الفراغ الزجاجي، ما أهدر عشرات الكيلوواط في التبريد والحرارة.'
        : 'Vacuum tube valve mechanics: requires a continuously heated cathode filament to emit electrons across a glass vacuum, wasting kilowatts as heat.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const TransistorDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 1.2' : 'Diagram 1.2'}
    title={lang === 'ar' ? 'مخطط الترانزستور الصلب' : 'Solid-State Transistor Schematic'}
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <svg
      viewBox="0 0 460 240"
      className="h-auto w-full"
      role="img"
      aria-label={lang === 'ar' ? 'مخطط الترانزستور الصلب' : 'Solid-State Transistor Schematic'}
    >
      <rect
        x="20"
        y="130"
        width="420"
        height="80"
        rx="2"
        className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        strokeWidth="1.2"
      />
      <rect
        x="65"
        y="130"
        width="90"
        height="36"
        rx="2"
        className="fill-[#40566B]/15 stroke-[#40566B] dark:stroke-[#78918A]"
        strokeWidth="1.5"
      />
      <rect
        x="305"
        y="130"
        width="90"
        height="36"
        rx="2"
        className="fill-[#40566B]/15 stroke-[#40566B] dark:stroke-[#78918A]"
        strokeWidth="1.5"
      />
      <rect
        x="160"
        y="114"
        width="140"
        height="16"
        rx="1"
        className="fill-[#C18B61]/25 stroke-[#C18B61]"
        strokeWidth="1.2"
      />
      <rect
        x="172"
        y="80"
        width="116"
        height="34"
        rx="2"
        className="fill-[#40566B] stroke-[#252B30] dark:stroke-[#78918A]"
        strokeWidth="1.2"
      />
      <line x1="110" y1="130" x2="110" y2="54" className="stroke-[#252B30] dark:stroke-[#EAE6DD]" strokeWidth="1.8" />
      <line x1="350" y1="130" x2="350" y2="54" className="stroke-[#252B30] dark:stroke-[#EAE6DD]" strokeWidth="1.8" />
      <line x1="230" y1="80" x2="230" y2="36" className="stroke-[#C18B61]" strokeWidth="2.2" />
      <text x="110" y="44" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono">
        Source / Emitter
      </text>
      <text x="230" y="26" textAnchor="middle" className="fill-[#C18B61] text-[11px] font-mono font-semibold">
        Gate / Base Control
      </text>
      <text x="350" y="44" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono">
        Drain / Collector
      </text>
      <text x="230" y="101" textAnchor="middle" className="fill-white text-[10px] font-mono">
        Solid-State Switch
      </text>
      <text x="230" y="125" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[9.5px] font-mono">
        No Heated Filament (&lt;100 W System)
      </text>
      <text x="110" y="152" textAnchor="middle" className="fill-[#40566B] dark:fill-[#EAE6DD] text-[11px] font-mono">
        n+
      </text>
      <text x="350" y="152" textAnchor="middle" className="fill-[#40566B] dark:fill-[#EAE6DD] text-[11px] font-mono">
        n+
      </text>
      <text x="230" y="185" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[11px] font-mono">
        Semiconductor Crystal (Ge / Si) · &gt;100,000× Energy Drop
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] me-1.5">
        {lang === 'ar' ? 'مخطط توضيحي 1.2' : 'Diagram 1.2'}
      </span>
      {lang === 'ar'
        ? 'بنية الترانزستور شبه الموصل: يستغني عن الفتيل الساخن والفراغ الزجاجي ليبدّل الإشارات داخل بلورة صلبة بقدرة أقل بأكثر من 100 ألف ضعف.'
        : 'Solid-state semiconductor switching eliminates vacuum heating filaments, shrinking system power from 150 kW down below 100 W.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const IntegratedCircuitDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 1.3' : 'Diagram 1.3'}
    title={lang === 'ar' ? 'مخطط الدوائر المتكاملة المسطحة (IC)' : 'Planar Integrated Circuit Schematic'}
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <svg
      viewBox="0 0 460 240"
      className="h-auto w-full"
      role="img"
      aria-label={lang === 'ar' ? 'مخطط الدوائر المتكاملة' : 'Planar Integrated Circuit Schematic'}
    >
      <rect
        x="24"
        y="20"
        width="412"
        height="200"
        rx="2"
        className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        strokeWidth="1.2"
      />
      {/* Monolithic Silicon Die */}
      <rect
        x="76"
        y="42"
        width="308"
        height="156"
        rx="3"
        className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#40566B]"
        strokeWidth="1.8"
      />
      {/* Planar NOR Gates */}
      {[0, 1].map((col) =>
        [0, 1].map((row) => (
          <g key={`nor-${col}-${row}`}>
            <rect
              x={104 + col * 144}
              y={60 + row * 68}
              width="108"
              height="46"
              rx="2"
              className="fill-[#40566B]/15 stroke-[#40566B]"
              strokeWidth="1.3"
            />
            <text
              x={158 + col * 144}
              y={80 + row * 68}
              textAnchor="middle"
              className="fill-[#40566B] dark:fill-[#EAE6DD] text-[10px] font-mono font-bold"
            >
              NOR Gate #{col * 2 + row + 1}
            </text>
            <text
              x={158 + col * 144}
              y={96 + row * 68}
              textAnchor="middle"
              className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9px] font-mono"
            >
              3 Transistors + Resistors
            </text>
          </g>
        ))
      )}
      {/* Planar Photolithography Interconnects */}
      <line x1="212" y1="83" x2="248" y2="83" stroke="#C18B61" strokeWidth="2.2" />
      <line x1="212" y1="151" x2="248" y2="151" stroke="#C18B61" strokeWidth="2.2" />
      <line x1="230" y1="83" x2="230" y2="151" stroke="#78918A" strokeWidth="2" />
      {/* Gold Bond Pins */}
      {[0, 1, 2, 3].map((p) => (
        <g key={`pin-${p}`}>
          <rect x="60" y={62 + p * 34} width="16" height="8" fill="#C18B61" />
          <rect x="384" y={62 + p * 34} width="16" height="8" fill="#C18B61" />
        </g>
      ))}
      <text x="230" y="191" textAnchor="middle" className="fill-[#C18B61] text-[10px] font-mono font-bold">
        Monolithic Silicon Wafer · Apollo AGC (~55 W) · Moore (1965)
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] me-1.5">
        {lang === 'ar' ? 'مخطط توضيحي 1.3' : 'Diagram 1.3'}
      </span>
      {lang === 'ar'
        ? 'الدائرة المتكاملة المسطحة (IC): تطبع البوابات المنطقية والترانزستورات والأسلاك المعدنية معًا على رقاقة سيليكون واحدة، مما سمح لحاسوب أبولو بالعمل بقدرة ~55 واط فقط.'
        : 'Planar photolithography prints multiple logic gates and metallic interconnects onto a single silicon die, powering the Apollo Guidance Computer at ~55 W.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const MicroprocessorDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 1.4' : 'Diagram 1.4'}
    title={lang === 'ar' ? 'معمارية المعالج الدقيق' : 'Microprocessor Architecture Schematic'}
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <svg
      viewBox="0 0 460 240"
      className="h-auto w-full"
      role="img"
      aria-label={lang === 'ar' ? 'معمارية المعالج الدقيق' : 'Microprocessor Architecture Schematic'}
    >
      <rect
        x="24"
        y="20"
        width="412"
        height="200"
        rx="2"
        className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        strokeWidth="1.2"
      />
      <rect
        x="46"
        y="40"
        width="170"
        height="72"
        rx="2"
        className="fill-[#40566B]/15 stroke-[#40566B]"
        strokeWidth="1.4"
      />
      <rect
        x="244"
        y="40"
        width="170"
        height="72"
        rx="2"
        className="fill-[#FAF9F6] dark:fill-[#1C2128] stroke-[#78918A]"
        strokeWidth="1.4"
      />
      <rect
        x="46"
        y="132"
        width="110"
        height="68"
        rx="2"
        className="fill-[#FAF9F6] dark:fill-[#1C2128] stroke-[#78918A]"
        strokeWidth="1.4"
      />
      <rect
        x="174"
        y="132"
        width="240"
        height="68"
        rx="2"
        className="fill-[#C18B61]/15 stroke-[#C18B61]"
        strokeWidth="1.4"
      />

      <text x="131" y="72" textAnchor="middle" className="fill-[#40566B] dark:fill-[#EAE6DD] text-[11px] font-mono font-semibold">
        ALU & Execution Units
      </text>
      <text x="131" y="92" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[10px] font-mono">
        Arithmetic / Logic
      </text>

      <text x="329" y="72" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-semibold">
        Control Unit
      </text>
      <text x="329" y="92" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[10px] font-mono">
        Fetch · Decode · Clock
      </text>

      <text x="101" y="164" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-semibold">
        Registers
      </text>
      <text x="101" y="182" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[10px] font-mono">
        Zero-Wait State
      </text>

      <text x="294" y="164" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-semibold">
        L1 / L2 On-Die Cache & Bus
      </text>
      <text x="294" y="182" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[10px] font-mono">
        Dennard Scaling: 10µm → 250nm
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] me-1.5">
        {lang === 'ar' ? 'مخطط توضيحي 1.4' : 'Diagram 1.4'}
      </span>
      {lang === 'ar'
        ? 'تكامل وحدة الحساب والمنطق ووحدة التحكم والذاكرة المخبئية داخل شريحة سيليكون واحدة لتقليص مسافات نقل الإشارات وتطبيق تحجيم دينارد.'
        : 'Monolithic CPU integration combining ALU, control unit, registers, and on-die cache during the Dennard scaling era.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const ModernEuvChipletDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 1.5' : 'Diagram 1.5'}
    title={lang === 'ar' ? 'معالجات EUV متعددة الرقائق والنوى' : 'Modern Multi-Chiplet EUV Processor Schematic'}
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <svg
      viewBox="0 0 460 240"
      className="h-auto w-full"
      role="img"
      aria-label={lang === 'ar' ? 'معمارية الرقائق الحديثة متعددة النوى' : 'Modern Multi-Chiplet EUV Processor Schematic'}
    >
      <rect
        x="20"
        y="16"
        width="420"
        height="208"
        rx="2"
        className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        strokeWidth="1.2"
      />
      {/* Central I/O Die */}
      <rect
        x="170"
        y="74"
        width="120"
        height="92"
        rx="2"
        className="fill-[#40566B] stroke-[#252B30]"
        strokeWidth="1.2"
      />
      <text x="230" y="114" textAnchor="middle" className="fill-white text-[10.5px] font-mono font-bold">
        Central I/O Die
      </text>
      <text x="230" y="132" textAnchor="middle" className="fill-[#E6D5C3] text-[9.5px] font-mono">
        12-Ch DDR5 + PCIe5
      </text>

      {/* 4 CCD Chiplets (Active vs Power-Gated) */}
      {[
        { x: 42, y: 34, label: 'CCD 1 (Active)', active: true },
        { x: 314, y: 34, label: 'CCD 2 (Active)', active: true },
        { x: 42, y: 138, label: 'CCD 3 (CC6 Idle)', active: false },
        { x: 314, y: 138, label: 'CCD 4 (Active)', active: true },
      ].map((ccd, idx) => (
        <g key={idx}>
          <rect
            x={ccd.x}
            y={ccd.y}
            width="104"
            height="68"
            rx="2"
            className={
              ccd.active
                ? 'fill-[#C18B61]/20 stroke-[#C18B61]'
                : 'fill-[#78918A]/20 stroke-[#78918A]'
            }
            strokeWidth="1.5"
          />
          <text
            x={ccd.x + 52}
            y={ccd.y + 30}
            textAnchor="middle"
            className="fill-[#252B30] dark:fill-[#EAE6DD] text-[10px] font-mono font-bold"
          >
            {ccd.label}
          </text>
          <text
            x={ccd.x + 52}
            y={ccd.y + 48}
            textAnchor="middle"
            className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9px] font-mono"
          >
            {ccd.active ? '5nm FinFET Cores' : 'Power-Gated (~0W)'}
          </text>
        </g>
      ))}
      <line x1="146" y1="74" x2="170" y2="96" stroke="#C18B61" strokeWidth="1.8" />
      <line x1="314" y1="74" x2="290" y2="96" stroke="#C18B61" strokeWidth="1.8" />
      <line x1="146" y1="168" x2="170" y2="144" stroke="#78918A" strokeWidth="1.8" />
      <line x1="314" y1="168" x2="290" y2="144" stroke="#C18B61" strokeWidth="1.8" />
      <text x="230" y="210" textAnchor="middle" className="fill-[#40566B] dark:fill-[#C18B61] text-[10px] font-mono font-bold">
        90–92B Transistors · Per-Core Power Gating · ~26 µJ/op
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      <span className="font-mono font-semibold text-[#40566B] dark:text-[#C18B61] me-1.5">
        {lang === 'ar' ? 'مخطط توضيحي 1.5' : 'Diagram 1.5'}
      </span>
      {lang === 'ar'
        ? 'معالجات EUV متعددة النوى والرقائق (Chiplets): تقسّم النوى إلى مجموعات مستقلة مع فصل تام للطاقة عن الرقائق الخاملة (CC6 Power Gating) لتجنب هدر الكهرباء.'
        : 'Modern 5nm–3nm chiplet processors split cores into independent dies linked to an I/O hub, using granular CC6 power gating to cut idle power.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const LeakageAndDarkSiliconDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 2.1' : 'Diagram 2.1'}
    title={
      lang === 'ar'
        ? 'تأثير التسرب الكمومي وسقف التبريد (Dark Silicon)'
        : 'Quantum Leakage Tunneling & Dark Silicon Thermal Ceiling'
    }
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <div className="mb-3 space-y-0.5">
      <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
        {lang === 'ar' ? 'مخطط توضيحي 2.1' : 'Diagram 2.1'}
      </p>
      <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
        {lang === 'ar'
          ? 'تأثير التسرب الكمومي وسقف التبريد (Dark Silicon) على تشغيل النوى'
          : 'Quantum Leakage Tunneling & Dark Silicon Thermal Ceiling'}
      </h3>
    </div>
    <svg viewBox="0 0 640 200" className="h-auto w-full" role="img" aria-label="Leakage and Dark Silicon thermal budget">
      <rect x="8" y="8" width="624" height="184" rx="2" className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]" />
      {/* Left Box: Gate Tunneling */}
      <rect x="24" y="24" width="276" height="152" rx="2" className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#D8D3C8] dark:stroke-[#3D4650]" />
      <text x="162" y="46" textAnchor="middle" className="fill-[#40566B] dark:fill-[#C18B61] text-[11px] font-mono font-bold">
        Subthreshold &amp; Oxide Leakage (~1–2 nm)
      </text>
      <rect x="82" y="64" width="160" height="22" className="fill-[#40566B]" />
      <text x="162" y="79" textAnchor="middle" className="fill-white text-[9.5px] font-mono">Gate Electrode</text>
      <rect x="82" y="88" width="160" height="10" className="fill-[#C18B61]/40 stroke-[#C18B61]" />
      <text x="162" y="114" textAnchor="middle" className="fill-[#C18B61] text-[9.5px] font-mono font-semibold">
        Thin Oxide → e⁻ Tunneling (Idle Power Loss)
      </text>
      <line x1="120" y1="86" x2="120" y2="146" stroke="#C18B61" strokeWidth="1.8" strokeDasharray="3 3" />
      <line x1="204" y1="86" x2="204" y2="146" stroke="#C18B61" strokeWidth="1.8" strokeDasharray="3 3" />
      <rect x="62" y="140" width="200" height="24" rx="2" className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#78918A]" />
      <text x="162" y="156" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        P_static = V · I_leak (Continuous Heat)
      </text>

      {/* Right Box: Dark Silicon Budget */}
      <rect x="320" y="24" width="296" height="152" rx="2" className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#D8D3C8] dark:stroke-[#3D4650]" />
      <text x="468" y="46" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-bold">
        Dark Silicon Thermal Cap (~100–150 W/cm²)
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const isHot = r < 2 && c < 2;
          return (
            <rect
              key={`ds-${r}-${c}`}
              x={366 + c * 52}
              y={60 + r * 22}
              width="44"
              height="16"
              rx="1"
              className={
                isHot
                  ? 'fill-[#C18B61]/80 stroke-[#C18B61]'
                  : 'fill-[#40566B]/25 stroke-[#40566B]/60'
              }
            />
          );
        })
      )}
      <rect x="366" y="152" width="12" height="10" className="fill-[#C18B61]/80" />
      <text x="384" y="160" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        Active Cores
      </text>
      <rect x="470" y="152" width="12" height="10" className="fill-[#40566B]/25 stroke-[#40566B]/60" />
      <text x="488" y="160" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        Dark / Throttled
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      {lang === 'ar'
        ? 'عند تصغير العازل إلى 1–2 نانومتر تتسرب الإلكترونات حتى في السكون (يمين/يسار)، ولا تسمح الميزانية الحرارية بتشغيل جميع الترانزستورات بأقصى تردد في وقت واحد.'
        : 'At 1–2 nm scales, gate oxide tunneling leaks static power while thermal caps prevent running every on-die core at peak clock simultaneously.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const DataCenterPueDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 3.1' : 'Diagram 3.1'}
    title={
      lang === 'ar'
        ? 'توزيع الطاقة الكهربائية داخل مركز البيانات (PUE = 1.56)'
        : 'Data Center Electrical Flow & PUE Breakdown (Avg 1.56)'
    }
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <div className="mb-3 space-y-0.5">
      <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
        {lang === 'ar' ? 'مخطط توضيحي 3.1' : 'Diagram 3.1'}
      </p>
      <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
        {lang === 'ar'
          ? 'توزيع الطاقة الكهربائية داخل مركز البيانات (معامل كفاءة PUE = 1.56)'
          : 'Data Center Electrical Flow & PUE Breakdown (Industry Avg PUE = 1.56)'}
      </h3>
    </div>
    <svg viewBox="0 0 640 160" className="h-auto w-full" role="img" aria-label="Data center PUE power distribution">
      <rect x="8" y="8" width="624" height="144" rx="2" className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]" />
      {/* Input Grid Power */}
      <rect x="26" y="42" width="150" height="76" rx="2" className="fill-[#40566B]" />
      <text x="101" y="72" textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">
        Total Utility Power
      </text>
      <text x="101" y="92" textAnchor="middle" className="fill-[#E6D5C3] text-[12px] font-mono font-bold">
        1.56 kW Input
      </text>
      {/* Arrows */}
      <line x1="176" y1="64" x2="246" y2="48" stroke="#40566B" strokeWidth="2.4" />
      <line x1="176" y1="96" x2="246" y2="112" stroke="#C18B61" strokeWidth="2.4" />
      {/* IT Servers Box */}
      <rect x="246" y="24" width="364" height="52" rx="2" className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#78918A]" strokeWidth="1.6" />
      <text x="428" y="46" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-bold">
        1.00 kW (64%) → IT Servers, Storage &amp; AI Accelerators
      </text>
      <text x="428" y="64" textAnchor="middle" className="fill-[#78918A] text-[10px] font-mono">
        Cloud Apps · Smartphone Sync · Generative AI Inference
      </text>
      {/* Cooling & Facility Overhead */}
      <rect x="246" y="88" width="364" height="48" rx="2" className="fill-[#C18B61]/15 stroke-[#C18B61]" strokeWidth="1.6" />
      <text x="428" y="108" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[11px] font-mono font-bold">
        0.56 kW (36%) → Cooling Chillers, Fans &amp; UPS Conversion
      </text>
      <text x="428" y="124" textAnchor="middle" className="fill-[#C18B61] text-[10px] font-mono">
        Improved from PUE ~2.00 (2010) → ~1.56 (2024)
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      {lang === 'ar'
        ? 'لكل 1.00 كيلوواط تستهلكه خوادم المعالجة، يتطلب مركز البيانات المتوسط 0.56 كيلوواط إضافية للتبريد وتحويل الجهد، رغم تحسن معامل PUE مقارنة بعام 2010.'
        : 'For every 1.00 kW powering server compute, an average facility draws 0.56 kW for cooling and UPS conversion—an improvement over ~2.00 PUE in 2010.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const ServerComparisonDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 4.1' : 'Diagram 4.1'}
    title={
      lang === 'ar'
        ? 'التفوق البنيوي لخادم R7615 الحديث مقابل R610'
        : 'Architectural Consolidation: 2010 R610 vs. Modern R7615'
    }
  >
    <figure className="w-full rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-4 sm:p-5">
    <div className="mb-3 space-y-0.5">
      <p className="font-mono text-xs text-[#40566B] dark:text-[#C18B61]">
        {lang === 'ar' ? 'مخطط توضيحي 4.1' : 'Diagram 4.1'}
      </p>
      <h3 className="text-base font-bold text-[#252B30] dark:text-[#EAE6DD]">
        {lang === 'ar'
          ? 'التفوق البنيوي لخادم R7615 الحديث (2024) مقابل خادم R610 (2010)'
          : 'Architectural Consolidation: 2010 R610 vs. Modern R7615 Server'}
      </h3>
    </div>
    <svg viewBox="0 0 640 190" className="h-auto w-full" role="img" aria-label="2010 R610 vs Modern R7615 internal layout">
      <rect x="8" y="8" width="624" height="174" rx="2" className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]" />
      {/* 2010 R610 */}
      <rect x="24" y="24" width="276" height="142" rx="2" className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#C18B61]" strokeWidth="1.5" />
      <text x="162" y="44" textAnchor="middle" className="fill-[#C18B61] text-[11px] font-mono font-bold">
        2010: Dell PowerEdge R610 (244 W)
      </text>
      <rect x="44" y="56" width="96" height="40" rx="2" className="fill-[#C18B61]/20 stroke-[#C18B61]" />
      <text x="92" y="79" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[9.5px] font-mono">Xeon 1 (6C)</text>
      <rect x="184" y="56" width="96" height="40" rx="2" className="fill-[#C18B61]/20 stroke-[#C18B61]" />
      <text x="232" y="79" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[9.5px] font-mono">Xeon 2 (6C)</text>
      <line x1="140" y1="76" x2="184" y2="76" stroke="#C18B61" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="162" y="120" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        24 GB DDR3 · QPI Inter-Socket Loss
      </text>
      <text x="162" y="142" textAnchor="middle" className="fill-[#C18B61] text-[10.5px] font-mono font-bold">
        2,938 ssj_ops/W (~14 Servers Needed)
      </text>

      {/* Modern R7615 */}
      <rect x="340" y="24" width="276" height="142" rx="2" className="fill-[#FAF9F6] dark:fill-[#181C22] stroke-[#40566B]" strokeWidth="1.8" />
      <text x="478" y="44" textAnchor="middle" className="fill-[#40566B] dark:fill-[#7EE2B8] text-[11px] font-mono font-bold">
        Modern: Dell PowerEdge R7615 (341 W)
      </text>
      <rect x="394" y="56" width="168" height="42" rx="2" className="fill-[#40566B]" />
      <text x="478" y="74" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">
        1 × AMD EPYC 9754 (128C)
      </text>
      <text x="478" y="89" textAnchor="middle" className="fill-[#E6D5C3] text-[9px] font-mono">
        CC6 Per-Core Power Gating + Baffles
      </text>
      <text x="478" y="120" textAnchor="middle" className="fill-[#565F66] dark:fill-[#A4AAB0] text-[9.5px] font-mono">
        2,250 GB DDR5 (12-Ch) · Titanium PSU
      </text>
      <text x="478" y="142" textAnchor="middle" className="fill-[#40566B] dark:fill-[#7EE2B8] text-[10.5px] font-mono font-bold">
        29,782 ssj_ops/W (10.1× Higher!)
      </text>
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
      {lang === 'ar'
        ? 'دمج مقبسين قديمين في مقبس واحد عالي الكثافة (128 نواة) مع توجيه الهواء ومزودات Titanium وبوابات الطاقة جعل خادمًا حديثًا واحدًا يعادل ~14 خادمًا من جيل 2010.'
        : 'Consolidating dual sockets into one 128-core chiplet CPU with DDR5, airflow baffles, CC6 sleep states, and Titanium PSUs achieves the throughput of ~14 legacy R610 units.'}
    </figcaption>
    </figure>
  </ZoomableBox>
);

export const SystolicVsSimtDiagram: React.FC<{ lang: Language }> = ({ lang }) => (
  <ZoomableBox
    subtitle={lang === 'ar' ? 'مخطط توضيحي 5.1' : 'Diagram 5.1'}
    title={lang === 'ar' ? 'مقارنة معمارية GPU (SIMT) مقابل TPU (السيستولية)' : 'GPU SIMT vs. TPU Systolic Matrix Comparison'}
  >
    <div className="grid gap-6 md:grid-cols-2">
    <figure className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5">
      <div className="mb-3 text-sm font-semibold text-[#252B30] dark:text-[#EAE6DD]">
        {lang === 'ar' ? 'معمارية GPU (حوسبة متوازية SIMT)' : 'GPU Architecture (SIMT Parallel Cores)'}
      </div>
      <svg viewBox="0 0 340 160" className="h-auto w-full" role="img" aria-label="GPU SIMT Architecture">
        <rect
          x="8"
          y="8"
          width="324"
          height="144"
          rx="2"
          className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={22 + col * 48}
              y={22 + row * 24}
              width="38"
              height="16"
              rx="1"
              className="fill-[#40566B]/20 stroke-[#40566B] dark:stroke-[#78918A]"
              strokeWidth="1"
            />
          ))
        )}
        <rect
          x="22"
          y="122"
          width="296"
          height="18"
          rx="1"
          className="fill-[#FAF9F6] dark:fill-[#1C2128] stroke-[#78918A]"
        />
        <text x="170" y="135" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[10px] font-mono">
          Shared L2 Cache & HBM3 Memory
        </text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
        {lang === 'ar'
          ? 'آلاف الخيوط المتوازية وأنوية Tensor توفر مرونة عالية للتدريب والاستدلال والمحاكاة العلمية.'
          : 'Thousands of SIMT cores and Tensor units maximize flexibility across training, inference, and HPC.'}
      </figcaption>
    </figure>

    <figure className="rounded border border-[#D8D3C8] dark:border-[#2C333B] bg-[#FAF9F6] dark:bg-[#1C2128] p-5">
      <div className="mb-3 text-sm font-semibold text-[#252B30] dark:text-[#EAE6DD]">
        {lang === 'ar' ? 'معمارية TPU (المصفوفة السيستولية MXU)' : 'TPU Architecture (Systolic Matrix Array)'}
      </div>
      <svg viewBox="0 0 340 160" className="h-auto w-full" role="img" aria-label="TPU Systolic Array Architecture">
        <rect
          x="8"
          y="8"
          width="324"
          height="144"
          rx="2"
          className="fill-[#ECE9E2] dark:fill-[#252B30] stroke-[#B8B2A6] dark:stroke-[#3D4650]"
        />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <g key={`sys-${row}-${col}`}>
              <rect
                x={82 + col * 46}
                y={22 + row * 24}
                width="28"
                height="16"
                rx="1"
                className="fill-[#C18B61]/25 stroke-[#C18B61]"
                strokeWidth="1.2"
              />
              {col < 3 && (
                <line
                  x1={110 + col * 46}
                  y1={30 + row * 24}
                  x2={128 + col * 46}
                  y2={30 + row * 24}
                  className="stroke-[#40566B] dark:stroke-[#78918A]"
                  strokeWidth="1.2"
                />
              )}
            </g>
          ))
        )}
        <text x="42" y="66" textAnchor="middle" className="fill-[#40566B] dark:fill-[#EAE6DD] text-[10px] font-mono">
          Data Flow →
        </text>
        <rect
          x="22"
          y="122"
          width="296"
          height="18"
          rx="1"
          className="fill-[#FAF9F6] dark:fill-[#1C2128] stroke-[#78918A]"
        />
        <text x="170" y="135" textAnchor="middle" className="fill-[#252B30] dark:fill-[#EAE6DD] text-[10px] font-mono">
          Neighbor-to-Neighbor MAC Pipeline
        </text>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-[#565F66] dark:text-[#A4AAB0]">
        {lang === 'ar'
          ? 'تنتقل القيم مباشرة بين وحدات الضرب والجمع لتقليل القراءات المتكررة من الذاكرة وخفض الطاقة لكل عملية.'
          : 'Data moves directly between neighboring MAC units, avoiding repeated SRAM reads and cutting energy per FLOP.'}
      </figcaption>
    </figure>
  </div>
  </ZoomableBox>
);
