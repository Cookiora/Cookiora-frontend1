import Link from "next/link";
import { PillButton, StatusMessage } from "@/components";

export default function NotFound() {
  return (
    <StatusMessage
      code="404"
      title="This page crumbled."
      description="The page you’re looking for doesn’t exist or has been moved."
    >
      <PillButton asChild>
        <Link href="/">Back to Cookiora</Link>
      </PillButton>
    </StatusMessage>
  );
}
