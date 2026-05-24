import Image from "next/image";

const AVO_W = 551;
const AVO_H = 800;
const AVO_RATIO = AVO_W / AVO_H;

type Props = {
  size?: number;
  withGlow?: boolean;
  className?: string;
  priority?: boolean;
};

export function AvoMascot({
  size = 280,
  withGlow = true,
  className,
  priority,
}: Props) {
  const height = size;
  const width = Math.round(size * AVO_RATIO);
  return (
    <div
      className={`relative inline-block ${className ?? ""}`}
      style={{ width, height }}
    >
      {withGlow && (
        <div
          aria-hidden="true"
          className="animate-avo-pulse pointer-events-none absolute inset-0 -z-10 m-auto rounded-full"
          style={{
            width: width * 1.1,
            height: width * 1.1,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(158,210,93,0.55) 0%, rgba(158,210,93,0) 70%)",
            filter: "blur(20px)",
          }}
        />
      )}
      <div className="animate-avo-float h-full w-full">
        <Image
          src="/avo-mascot.png"
          alt="AVO mascot"
          width={width}
          height={height}
          priority={priority}
          className="h-full w-full object-contain drop-shadow-[0_20px_50px_rgba(158,210,93,0.18)]"
        />
      </div>
    </div>
  );
}
