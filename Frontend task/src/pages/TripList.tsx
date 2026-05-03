import { useState, useMemo, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Grid, Text, Box } from "@radix-ui/themes";
import type { Trip, SortField } from "../types/types";
import { TripCard } from "../components/TripCard";
import { TripTable } from "../components/TripTable";
import { ControlBar } from "../components/ControlBar";

const apiUrl = import.meta.env.VITE_API_URL;

const PAGE_SIZE = 12;

async function fetchTrips(): Promise<Trip[]> {
  const res = await fetch(`${apiUrl}/trips`);
  return res.json();
}

export default function TripList() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("title");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [filterRating, setFilterRating] = useState("all");
  const [emissionLimit, setEmissionLimit] = useState(99999);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [displayCount, setDisplayCount] = useState(PAGE_SIZE);

  const sentinelRef = useRef<HTMLDivElement>(null);

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: fetchTrips,
    staleTime: 1000 * 60 * 5,
  });

  const tripMaxCo2 = useMemo(
    () => trips.length ? Math.ceil(trips.reduce((max, t) => Math.max(max, t.co2kilograms), 0)) : 99999,
    [trips]
  );

  //since we are using React 19 and Js complier its no really necessary but incase we switch to React 18 or older this will help with performance
  const filteredTrips = useMemo(() => {
    let result = [...trips];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q)
      );
    }

    // "all" avoids empty-string crash in Radix Select
    if (filterRating !== "all") {
      result = result.filter((t) => t.rating >= Number(filterRating));
    }

    if (emissionLimit < tripMaxCo2) {
      result = result.filter((t) => t.co2kilograms <= emissionLimit);
    }

    result.sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return sortDir === "asc" ? -1 : 1;
      if (a[sortBy] > b[sortBy]) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [trips, search, sortBy, sortDir, filterRating, emissionLimit, tripMaxCo2]);

  // recreated each change to avoid stale closure
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && displayCount < filteredTrips.length) {
          setDisplayCount((prev) => prev + PAGE_SIZE);
        }
      },
      // 200px pre-load margin so cards appear before the user hits the bottom
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [displayCount, filteredTrips.length]);

  const visibleTrips = filteredTrips.slice(0, displayCount);

  function resetDisplay() {
    setDisplayCount(PAGE_SIZE);
  }

  if (isLoading) return <Box p="6"><Text>Loading...</Text></Box>;

  return (
    <Box p="5" style={{ backgroundColor: "var(--gray-2)", minHeight: "100vh" }}>

      <ControlBar
        search={search}
        onSearchChange={(query) => { setSearch(query); resetDisplay(); }}
        sortBy={sortBy}
        onSortByChange={(field) => { setSortBy(field); resetDisplay(); }}
        sortDir={sortDir}
        onSortDirToggle={() => { setSortDir((d) => (d === "asc" ? "desc" : "asc")); resetDisplay(); }}
        filterRating={filterRating}
        onFilterRatingChange={(rating) => { setFilterRating(rating); resetDisplay(); }}
        emissionLimit={emissionLimit}
        onEmissionLimitChange={(limit) => { setEmissionLimit(limit); resetDisplay(); }}
        tripMaxCo2={tripMaxCo2}
        viewMode={viewMode}
        onViewModeChange={(mode) => { setViewMode(mode); resetDisplay(); }}
      />

      <Text size="2" color="gray" mb="4" as="p">
        {filteredTrips.length} trips found
      </Text>

      {viewMode === "card" && (
        <Grid columns={{ initial: "1", sm: "2", md: "3", lg: "4" }} gap="5">
          {visibleTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </Grid>
      )}

      {viewMode === "table" && <TripTable trips={visibleTrips} />}

      {/* sentinel */}
      <Box ref={sentinelRef} py="5" style={{ textAlign: "center" }}>
        {displayCount < filteredTrips.length ? (
          <Text size="2" color="gray">Loading more trips…</Text>
        ) : filteredTrips.length > 0 ? (
          <Text size="2" color="gray">All {filteredTrips.length} trips loaded</Text>
        ) : (
          <Text size="2" color="gray">No trips match your search</Text>
        )}
      </Box>

    </Box>
  );
}
