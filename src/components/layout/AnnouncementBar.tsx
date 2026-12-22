import { Container } from "../ui/Container";

export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-on-primary text-[11px] font-medium uppercase tracking-[0.8px]">
      <Container className="h-9 flex items-center justify-center md:justify-between">
        <span className="hidden md:inline text-on-primary/80">
          SEASON 04 — AUTUMN / WINTER
        </span>

        <span className="flex items-center gap-2 text-center">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
          <span className="hidden md:inline">
            COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER $200
          </span>
          <span className="inline md:hidden">
            Free express shipping over $200
          </span>
        </span>

        <span className="hidden md:inline text-on-primary/80">
          WORLDWIDE DELIVERY
        </span>
      </Container>
    </div>
  );
}
