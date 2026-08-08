import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";

export default function SortButton({
  isSorted,
  onClick,
}: {
  isSorted: string | boolean;
  onClick: ((event: unknown) => void) | undefined;
}) {
  return (
    <Button variant="ghost" onClick={onClick}>
      {isSorted === "asc" ? (
        <HugeiconsIcon icon={ArrowUpIcon} strokeWidth={2} aria-hidden="false" />
      ) : isSorted === "desc" ? (
        <HugeiconsIcon
          icon={ArrowDownIcon}
          strokeWidth={2}
          aria-hidden="false"
        />
      ) : (
        <HugeiconsIcon
          icon={ArrowUpDownIcon}
          strokeWidth={2}
          aria-hidden="false"
        />
      )}
    </Button>
  );
}
