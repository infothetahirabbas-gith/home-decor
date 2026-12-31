import { rooms, counts } from "@/lib/content";
import { RoomCard } from "@/components/cards";
import { Container, SectionHead } from "@/components/templates";
import { Breadcrumbs, Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Room-by-Room Decor Guides",
  `Decorating guides for ${counts.rooms} rooms: living rooms, bedrooms, kitchens, bathrooms, offices, small apartments and more. Layout, lighting, colour, storage and checklists for every space.`,
  "/rooms",
  rooms[0].image
);

export default function RoomsPage() {
  return (
    <Container className="py-14">
      <Breadcrumbs trail={[{ label: "Rooms" }]} />
      <div className="mt-10">
        <SectionHead as="h1"
          eyebrow="Explore by room"
          title="Every room, done properly"
          copy={`${counts.rooms} room guides covering layout, lighting, flooring, textiles, storage and the small-room and accessible choices that make a space work for real life.`}
        />
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room, i) => (
          <Reveal key={room.slug} delay={(i % 3) * 80}>
            <RoomCard room={room} tall={i % 5 === 0} />
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
