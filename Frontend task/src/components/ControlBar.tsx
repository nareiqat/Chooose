import {
  Flex, Box, Text, TextField, Select, IconButton,
  Slider, Popover, Badge, Button, SegmentedControl,
} from "@radix-ui/themes";
import {
  MagnifyingGlassIcon, ArrowUpIcon, ArrowDownIcon,
  MixerHorizontalIcon, DashboardIcon, TableIcon,
} from "@radix-ui/react-icons";
import type { SortField } from "../types/types";
import { formatCo2 } from "../utils/formatters";

interface ControlBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sortBy: SortField;
  onSortByChange: (value: SortField) => void;
  sortDir: "asc" | "desc";
  onSortDirToggle: () => void;
  filterRating: string;
  onFilterRatingChange: (value: string) => void;
  emissionLimit: number;
  onEmissionLimitChange: (value: number) => void;
  tripMaxCo2: number;
  viewMode: "card" | "table";
  onViewModeChange: (value: "card" | "table") => void;
}

export function ControlBar({
  search, onSearchChange,
  sortBy, onSortByChange,
  sortDir, onSortDirToggle,
  filterRating, onFilterRatingChange,
  emissionLimit, onEmissionLimitChange,
  tripMaxCo2,
  viewMode, onViewModeChange,
}: ControlBarProps) {
  const activeFilterCount =
    (filterRating !== "all" ? 1 : 0) + (emissionLimit < tripMaxCo2 ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  return (
    <Flex gap="3" mb="4" align="center" wrap="wrap">

      <Box flexGrow="1" style={{ minWidth: "200px" }}>
        <TextField.Root
          placeholder="Search trips…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        >
          <TextField.Slot>
            <MagnifyingGlassIcon />
          </TextField.Slot>
        </TextField.Root>
      </Box>

      <Flex gap="2" align="center">
        <Text size="2" color="gray">Sort</Text>
        <Select.Root value={sortBy} onValueChange={(field) => onSortByChange(field as SortField)}>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="title">Title</Select.Item>
            <Select.Item value="rating">Rating</Select.Item>
            <Select.Item value="days">Days</Select.Item>
            <Select.Item value="co2kilograms">CO₂</Select.Item>
          </Select.Content>
        </Select.Root>
        <IconButton
          variant="soft"
          onClick={onSortDirToggle}
          aria-label="Toggle sort direction"
        >
          {sortDir === "asc" ? <ArrowUpIcon /> : <ArrowDownIcon />}
        </IconButton>
      </Flex>

      <Popover.Root>
        <Popover.Trigger>
          <Button variant="soft" color={hasActiveFilters ? "indigo" : "gray"}>
            <MixerHorizontalIcon />
            Filters
            {hasActiveFilters && (
              <Badge size="1" color="indigo" radius="full">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </Popover.Trigger>
        <Popover.Content style={{ width: 280 }}>
          <Flex direction="column" gap="4">

            <Flex direction="column" gap="2">
              <Text size="2" weight="bold">Min rating</Text>
              <Select.Root value={filterRating} onValueChange={onFilterRatingChange}>
                <Select.Trigger placeholder="Any" />
                <Select.Content>
                  {/* "all" sentinel avoids empty-string crash in Radix Select */}
                  <Select.Item value="all">Any</Select.Item>
                  <Select.Item value="3">3+</Select.Item>
                  <Select.Item value="4">4+</Select.Item>
                  <Select.Item value="4.5">4.5+</Select.Item>
                </Select.Content>
              </Select.Root>
            </Flex>

            <Flex direction="column" gap="2">
              <Flex justify="between">
                <Text size="2" weight="bold">Max emissions</Text>
                <Text size="2" color="gray">
                  {emissionLimit >= tripMaxCo2 ? "Any" : formatCo2(emissionLimit)}
                </Text>
              </Flex>
              <Slider
                value={[Math.min(emissionLimit, tripMaxCo2)]}
                onValueChange={([limit]) => onEmissionLimitChange(limit)}
                min={0}
                max={tripMaxCo2}
                step={50}
              />
            </Flex>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                color="gray"
                size="1"
                onClick={() => {
                  onFilterRatingChange("all");
                  onEmissionLimitChange(99999);
                }}
              >
                Clear filters
              </Button>
            )}
          </Flex>
        </Popover.Content>
      </Popover.Root>

      <SegmentedControl.Root
        value={viewMode}
        onValueChange={(mode) => onViewModeChange(mode as "card" | "table")}
      >
        <SegmentedControl.Item value="card">
          <Flex gap="1" align="center"><DashboardIcon /> Cards</Flex>
        </SegmentedControl.Item>
        <SegmentedControl.Item value="table">
          <Flex gap="1" align="center"><TableIcon /> Table</Flex>
        </SegmentedControl.Item>
      </SegmentedControl.Root>

    </Flex>
  );
}
