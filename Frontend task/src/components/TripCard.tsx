import { Link } from "react-router-dom";
import { Card, Inset, Text, Flex, Button } from "@radix-ui/themes";
import type { Trip } from "../types/types";
import { emissionsInTons } from "../utils/formatters";
import { StarRating } from "./StarRating";

interface TripCardProps {
  trip: Trip;
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <Card size="1" style={{ padding: 1, overflow: "hidden" }}>
      {/* Inset clips the background image flush to the card border */}
      <Inset
        clip="border-box"
        side="all"
        pb="current"
        style={{ padding: 20, paddingBottom: 30, backgroundColor: "white" }}
      >
        <Flex
          direction="column"
          align="center"
          justify="start"
          height="300px"
          gapY="6"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.75)), url(${trip.photoUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "8px",
            color: "white",
            position: "relative",
            paddingTop: "20px",
          }}
        >
          <Flex direction="column" align="center" gap="1" mt="4">
            <Text size="5" weight="medium">{trip.title}</Text>
            <Text size="1" style={{ opacity: 0.9 }}>
              {trip.countries.length} countries, {trip.days} days
            </Text>
          </Flex>

          <Button asChild size="3" variant="solid" style={{ cursor: "pointer" }}>
            <Link to={`/trips/${trip.id}`}>Learn more</Link>
          </Button>

          <Flex
            justify="between"
            align="center"
            width="90%"
            p="2"
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              borderRadius: "8px",
              position: "absolute",
              bottom: "60px",
            }}
          >
            <Text size="1" weight="regular">Emissions offset:</Text>
            <Text size="1" weight="regular">{emissionsInTons(trip.co2kilograms)} Co₂e</Text>
          </Flex>

          <Flex
            justify="between"
            align="center"
            p="3"
            style={{
              backgroundColor: "white",
              color: "black",
              borderRadius: "12px 12px 0 0",
              position: "absolute",
              bottom: "0",
              width: "90%",
              height: "50px",
            }}
          >
            <Text size="2" weight="medium">Trip rating</Text>
            <Flex align="center" gap="1">
              <StarRating rating={trip.rating} />
              <Text size="2" weight="medium" ml="1">{trip.rating}</Text>
            </Flex>
          </Flex>
        </Flex>
      </Inset>
    </Card>
  );
}
