import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Box, Flex, Grid, Card, Heading, Text, Button, Separator, Container } from "@radix-ui/themes";
import type { Trip } from "../types/types";
import { formatCo2 } from "../utils/formatters";

const apiUrl = import.meta.env.VITE_API_URL;

const icons = [
  <svg key="flag" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
  </svg>,
  <svg key="globe" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>,
  <svg key="case" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>,
  <svg key="users" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
];

export default function TripDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: trip, isLoading } = useQuery<Trip>({
    queryKey: ["trip", id],
    queryFn: async () => {
      const res = await fetch(`${apiUrl}/trips/${id}`);
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <Box p="6"><Text>Loading…</Text></Box>;
  if (!trip) return <Box p="6"><Text>Trip not found.</Text></Box>;

  return (
    <Box style={{ backgroundColor: "var(--gray-5)", minHeight: "100vh" }}>
      <Container size="4" p="6">
        <Button
          variant="ghost"
          color="gray"
          mb="5"
          onClick={() => navigate(-1)}
          style={{ cursor: "pointer" }}
        >
          Go back
        </Button>

        <Heading size="5" mb="1">{trip.title}</Heading>
        <Text as="p" size="2" color="gray" mb="4">{trip.subtitle}</Text>

        <Grid columns={{ initial: "1", sm: "3fr 1fr" }} gap="6" align="start">

          <Box>
            <img
              src={trip.photoUrl}
              alt={trip.title}
              fetchPriority="high"
              style={{ width: "100%", height: "360px", objectFit: "cover", borderRadius: "var(--radius-3)", display: "block", marginBottom: "32px" }}
            />
            <Heading size="4" mb="4">Overview</Heading>
            <Grid columns={{ initial: "1", sm: "2" }} gap="5" mb="6">
              {trip.advantages.map((adv, i) => (
                <Flex key={i} gap="4" align="start">
                  <Box style={{ flexShrink: 0, color: "var(--gray-11)", marginTop: "2px" }}>
                    {icons[i % icons.length]}
                  </Box>
                  <Box>
                    <Text as="p" size="3" weight="bold" mb="1">{adv.title}</Text>
                    <Text as="p" size="2" color="gray">{adv.description}</Text>
                  </Box>
                </Flex>
              ))}
            </Grid>
            <Separator size="4" my="4" />
            <Text as="p" size="3" color="gray" style={{ lineHeight: 1.75 }}>{trip.description}</Text>
          </Box>

          <Box>
            <Card variant="surface">
              <Heading size="6" mb="1">{trip.days} days</Heading>
              <Text size="2" color="gray">Emissions: {formatCo2(trip.co2kilograms)}</Text>
              <Separator size="4" my="4" />
              <Text as="p" size="2" weight="regular" mb="3">Countries included:</Text>
              <Grid columns="2" gap="1">
                {trip.countries.map((country) => (
                  <Flex key={country} align="center" gap="1">
                    <Text size="2" color="gray">•</Text>
                    <Text size="2" color="gray">{country}</Text>
                  </Flex>
                ))}
              </Grid>
            </Card>
          </Box>

        </Grid>
      </Container>
    </Box>
  );
}
