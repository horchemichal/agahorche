import { PoradnikPage, poradnikMetadata } from "@/components/poradnik/poradnik-page";

export const generateMetadata = () => poradnikMetadata("thermomix-bialy");

export default function Page() {
  return <PoradnikPage slug="thermomix-bialy" />;
}
