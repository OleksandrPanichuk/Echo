import { Button } from "@workspace/ui/components/button";
import { useVapi } from "@/modules/widget/hooks";

export default function Page() {
  const { startCall, endCall } = useVapi();
  return (
    <div className="flex items-center justify-center min-h-svh">
      <Button>Start call</Button>
      <Button>End call</Button>
    </div>
  );
}
