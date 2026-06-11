import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/emboss/ui/progress";

export default function ProgressHero() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Progress value={64}>
        <div className="flex items-center justify-between pb-2">
          <ProgressLabel>Bouncing mix</ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>
    </div>
  );
}
