/** The app's footvolley coach: an original character, drawn in code so he works offline and stays sharp at any size. */
export type Pose = 'point' | 'cheer' | 'oops' | 'party';

const SKIN = '#b9773f', SHADE = '#9c6130', HAIR = '#2a1a14', NAVY = 'var(--color-navy)', GREEN = 'var(--color-lime)', GRAPE = 'var(--color-grape)';
type Point = [number, number];

export function Ball({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 12})`}>
      <circle r="12" fill="#fff" />
      <path d="M-11.5-3.5C-5-7 0-6 4-11.3A12 12 0 0 0-11.5-3.5Z" fill={GREEN} />
      <path d="M11.3-4C6 0 5 5 7.5 9.4A12 12 0 0 0 11.3-4Z" fill={GRAPE} />
      <path d="M-10 6.6C-5 4-1 6 .5 12A12 12 0 0 1-10 6.6Z" fill={NAVY} />
      <circle r="12" fill="none" stroke={NAVY} strokeWidth="1.8" />
    </g>
  );
}

/** A bent arm with a jersey sleeve. */
function Arm({ from, elbow, hand }: { from: Point; elbow: Point; hand: Point }) {
  const cuff: Point = [from[0] + (elbow[0] - from[0]) * 0.55, from[1] + (elbow[1] - from[1]) * 0.55];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${from}L${elbow}L${hand}`} stroke={SKIN} strokeWidth="16" />
      <path d={`M${from}L${cuff}`} stroke={GREEN} strokeWidth="24" />
      <path d={`M${from}L${from[0] + (cuff[0] - from[0]) * 0.7} ${from[1] + (cuff[1] - from[1]) * 0.7}`} stroke={NAVY} strokeWidth="24.5" />
      <circle cx={hand[0]} cy={hand[1]} r="10.5" fill={SKIN} />
    </g>
  );
}

const CURLS: [number, number, number][] = [[70, 47, 9], [74, 36, 10], [84, 28, 10.5], [96, 24, 11], [108, 25, 10.5], [119, 30, 10], [127, 39, 9.5], [130, 49, 8]];

function Head({ pose }: { pose: Pose }) {
  const line = { fill: 'none', stroke: HAIR, strokeLinecap: 'round' as const };
  const happy = pose === 'cheer' || pose === 'party';
  return (
    <g>
      <path d="M89 90h22v24q-11 8-22 0Z" fill={SHADE} />
      <circle cx="68" cy="66" r="7" fill={SKIN} /><circle cx="132" cy="66" r="7" fill={SKIN} />
      <path d="M69 56C69 34 131 34 131 56V70C131 91 117 103 100 103S69 91 69 70Z" fill={SKIN} />
      {/* short, tidy beard */}
      <path d="M69 64C70 74 74 77 81 75C88 71 112 71 119 75C126 77 130 74 131 64V71C131 93 117 105 100 105S69 93 69 71Z" fill={HAIR} />
      {CURLS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={HAIR} />)}
      <path d="M74 46C80 34 120 34 126 46C118 41 82 41 74 46Z" fill={HAIR} />
      <path d="M80 33q4-5 8-2M97 27q4-5 8-1M114 33q4-3 6 2" stroke="#4d342a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {happy ? (
        <path d="M81 62q6-8 12 0M107 62q6-8 12 0" {...line} strokeWidth="4" />
      ) : (
        [87, 113].map(x => <g key={x}><ellipse cx={x} cy="60" rx="4.2" ry="5" fill={HAIR} /><circle cx={x + 1.5} cy="58" r="1.5" fill="#fff" /></g>)
      )}
      <path d={pose === 'oops' ? 'M80 51q6-1 12-5M108 46q6 4 12 5' : 'M80 50q6-5 12-2M108 48q6-3 12 2'} {...line} strokeWidth="3.6" />
      <path d="M97 69q3 3 6 0" fill="none" stroke={SHADE} strokeWidth="2.8" strokeLinecap="round" />
      {pose === 'oops' ? (
        <path d="M86 83q14 4 28-2q-3 10-14 11q-10 0-14-9Z" fill="#fff" />
      ) : (
        <>
          <path d="M82 79Q100 84 118 79Q115 98 100 98T82 79Z" fill="#7c2433" />
          <path d="M82 79Q100 84 118 79Q117 86 114 89Q100 92 86 89Q83 86 82 79Z" fill="#fff" />
        </>
      )}
    </g>
  );
}

const Body = () => (
  <g>
    <g stroke={SKIN} strokeWidth="18" strokeLinecap="round"><path d="M83 208L81 244" /><path d="M117 208L119 244" /></g>
    <path d="M71 251q2-10 14-8q6 1 6 8ZM109 251q0-7 6-8q12-2 14 8Z" fill={SKIN} />
    <path d="M69 176H131L136 217Q120 222 104 217L100 199L96 217Q80 222 64 217Z" fill={GRAPE} />
    <path d="M69 176L64 217L71 218.5L76 176ZM131 176L136 217L129 218.5L124 176Z" fill={GREEN} />
    <path d="M62 121Q74 110 88 108Q100 118 112 108Q126 110 138 121L132 181Q100 188 68 181Z" fill={NAVY} />
    <path d="M86 108Q100 122 114 108" fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" />
    <path d="M66.5 160Q100 168 133.9 160L133 170Q100 178 67 170Z" fill={GRAPE} />
    <Ball x={100} y={141} r={11} />
  </g>
);

/** `bust` crops to the waist, for small spaces. */
export default function Coach({ pose, bust = false, className = '' }: { pose: Pose; bust?: boolean; className?: string }) {
  return (
    <svg viewBox={bust ? '14 0 172 172' : '14 0 172 262'} className={className} aria-hidden>
      {!bust && <ellipse cx="100" cy="252" rx="52" ry="7" fill="#17262b" opacity=".12" />}
      <g className={pose === 'party' ? 'coach-jump' : ''}>
        {pose === 'point' && <Arm from={[68, 124]} elbow={[42, 148]} hand={[68, 172]} />}
        <Body />
        {pose === 'cheer' && <Arm from={[68, 124]} elbow={[40, 138]} hand={[32, 112]} />}
        {pose === 'party' && <><Arm from={[68, 124]} elbow={[42, 98]} hand={[34, 52]} /><Arm from={[132, 124]} elbow={[158, 98]} hand={[166, 52]} /></>}
        <Head pose={pose} />
        {pose === 'point' && (
          <g>
            <path d="M132 124L162 138" stroke={SKIN} strokeWidth="16" strokeLinecap="round" />
            <g className="coach-wag">
              <path d="M162 138L162 100" stroke={SKIN} strokeWidth="16" strokeLinecap="round" />
              <path d="M162 98V72" stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
              <rect x="150.5" y="86" width="23" height="21" rx="9" fill={SKIN} />
              <path d="M154 95q5 4 11 1" stroke={SHADE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
            <path d="M132 124L148.5 131.7" stroke={GREEN} strokeWidth="24" strokeLinecap="round" /><path d="M132 124L143.5 129.4" stroke={NAVY} strokeWidth="24.5" strokeLinecap="round" />
          </g>
        )}
        {pose === 'cheer' && <><Arm from={[132, 124]} elbow={[162, 106]} hand={[160, 60]} /><g className="coach-bounce"><Ball x={42} y={62} r={16} /></g></>}
        {pose === 'oops' && <><Arm from={[68, 124]} elbow={[34, 94]} hand={[70, 40]} /><Arm from={[132, 124]} elbow={[166, 94]} hand={[130, 40]} /></>}
      </g>
    </svg>
  );
}
