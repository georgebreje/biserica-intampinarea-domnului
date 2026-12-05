import Entrance from "./Entrance";
export default function Foundation() {
  return (
    <Entrance>
      <svg
        className="foundation"
        aria-hidden="true"
        viewBox="0 0 300 135"
        fill="none"
        stroke="currentColor"
      >
        <g>
          <path d="M5 128h290M26 121h248M42 121v-16h64v16m88 0v-16h64v16M75 105v16m150-16v16" />
        </g>
        <g>
          <path d="M48 105V91a102 84 0 0 1 204 0v14M64 105V91a86 69 0 0 1 172 0v14M82 105V91a68 54 0 0 1 136 0v14" />
        </g>
        <g>
          {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((a) => {
            const t = (a * Math.PI) / 180;
            return (
              <path
                key={a}
                d={`M${150 + 102 * Math.sin(t)} ${91 - 84 * Math.cos(t)} L${150 + 68 * Math.sin(t)} ${91 - 54 * Math.cos(t)}`}
              />
            );
          })}
        </g>
      </svg>
    </Entrance>
  );
}
