import { Link } from "react-router-dom";
import { Box, Table, Text, Flex } from "@radix-ui/themes";
import type { Trip } from "../types/types";
import { formatCo2 } from "../utils/formatters";
import { StarRating } from "./StarRating";

interface TripTableProps {
  trips: Trip[];
}

export function TripTable({ trips }: TripTableProps) {
  return (
    <Box style={{ overflowX: "auto" }}>
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Photo</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Title</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Countries</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Days</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>CO₂</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Rating</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {trips.map((trip) => (
            <Table.Row key={trip.id} align="center">
              <Table.Cell>
                <img
                  src={trip.photoUrl}
                  alt={trip.title}
                  loading="lazy"
                  style={{
                    width: 64,
                    height: 44,
                    objectFit: "cover",
                    borderRadius: 6,
                    display: "block",
                  }}
                />
              </Table.Cell>
              <Table.Cell>
                <Link to={`/trips/${trip.id}`} style={{ textDecoration: "none" }}>
                  <Text size="2" weight="bold" color="indigo">{trip.title}</Text>
                </Link>
              </Table.Cell>
              <Table.Cell>
                <Text size="2" color="gray">
                  {trip.countries.slice(0, 3).join(", ")}
                  {trip.countries.length > 3 ? ` +${trip.countries.length - 3}` : ""}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Text size="2">{trip.days} days</Text>
              </Table.Cell>
              <Table.Cell>
                <Text size="2">{formatCo2(trip.co2kilograms)}</Text>
              </Table.Cell>
              <Table.Cell>
                <Flex align="center" gap="1">
                  <StarRating rating={trip.rating} />
                  <Text size="2" ml="1">{trip.rating}</Text>
                </Flex>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
