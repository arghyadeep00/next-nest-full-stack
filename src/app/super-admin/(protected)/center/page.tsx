"use client";

import {
  Badge,
  Button,
  Card,
  Divider,
  Group,
  Modal,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  IconBuilding,
  IconEye,
  IconSearch,
  IconUsers,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";
import SummaryCard from "@/components/super-admin/ui/SummaryCard";

type CenterStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "SUSPENDED";
type CreatorType =
  "SYSTEM" | "PLATFORM_ADMIN" | "SUPER_ADMIN" | "ORGANIZATION_USER";
type StatusFilter = "ALL" | CenterStatus;

type CentralAccountSummary = {
  id: number;
  uid: string;
  owner_user_uid: string | null;
  name: string;
  status: CenterStatus;
  created_by: number | null;
  created_by_user_type: CreatorType | null;
  created_at: string;
  updated_at: string;
};

type Center = {
  id: number;
  uid: string;
  central_account_uid: string;
  central_account: CentralAccountSummary;
  organization_uid: string;
  organization: { uid: string; name: string };
  name: string;
  code: string | null;
  timezone: string;
  address: string | null;
  email: string;
  phone: string | null;
  status: CenterStatus;
  created_by: number | null;
  created_by_user_type: CreatorType | null;
  created_at: string;
  updated_at: string;
};

const demoCentralAccounts = {
  mgpZlUlj: {
    id: 1,
    uid: "mgpZlUlj",
    owner_user_uid: "uR3wGk9P",
    name: "Wamallick Health Group",
    status: "ACTIVE",
    created_by: null,
    created_by_user_type: "SYSTEM",
    created_at: "2026-12-22T05:42:43.499Z",
    updated_at: "2026-12-22T05:42:43.499Z",
  },
  A7qK2pLm: {
    id: 2,
    uid: "A7qK2pLm",
    owner_user_uid: "Y8cR5mNa",
    name: "Northstar Health Network",
    status: "ACTIVE",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-11-28T15:20:00.000Z",
    updated_at: "2026-12-10T09:15:00.000Z",
  },
  q7Vn3LtB: {
    id: 3,
    uid: "q7Vn3LtB",
    owner_user_uid: null,
    name: "Harborview Care Partners",
    status: "INACTIVE",
    created_by: 2,
    created_by_user_type: "PLATFORM_ADMIN",
    created_at: "2026-10-04T08:45:00.000Z",
    updated_at: "2026-12-02T11:00:00.000Z",
  },
} satisfies Record<string, CentralAccountSummary>;

const demoCenters: Center[] = [
  {
    id: 1,
    uid: "W4dZEkJM",
    central_account_uid: "mgpZlUlj",
    central_account: demoCentralAccounts.mgpZlUlj,
    organization_uid: "IvJiEW4C",
    organization: { uid: "IvJiEW4C", name: "Wamallick Medical Services" },
    name: "Test Center",
    code: null,
    timezone: "Asia/Kolkata",
    address: "Bally, Howrah",
    email: "wamallick01@gmail.com",
    phone: "+91 9662371363",
    status: "ACTIVE",
    created_by: null,
    created_by_user_type: "SYSTEM",
    created_at: "2026-12-22T05:42:43.499Z",
    updated_at: "2026-12-22T05:42:43.499Z",
  },
  {
    id: 2,
    uid: "a2Kp9LsD",
    central_account_uid: "mgpZlUlj",
    central_account: demoCentralAccounts.mgpZlUlj,
    organization_uid: "IvJiEW4C",
    organization: { uid: "IvJiEW4C", name: "Wamallick Medical Services" },
    name: "Riverside Clinic",
    code: "RIV-002",
    timezone: "Asia/Kolkata",
    address: "Salt Lake, Kolkata",
    email: "riverside@example.test",
    phone: "+91 90000 10001",
    status: "ACTIVE",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-12-18T10:15:00.000Z",
    updated_at: "2026-12-18T10:15:00.000Z",
  },
  {
    id: 3,
    uid: "f4Dn8RwQ",
    central_account_uid: "A7qK2pLm",
    central_account: demoCentralAccounts.A7qK2pLm,
    organization_uid: "C9mJ3xTb",
    organization: { uid: "C9mJ3xTb", name: "Northstar Family Care" },
    name: "Northstar Family Care",
    code: "NS-001",
    timezone: "Asia/Kolkata",
    address: "New Town, Kolkata",
    email: "contact@northstar.example.test",
    phone: "+91 90000 10002",
    status: "PENDING",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-12-16T08:30:00.000Z",
    updated_at: "2026-12-16T08:30:00.000Z",
  },
  {
    id: 4,
    uid: "t6Zb2WkP",
    central_account_uid: "q7Vn3LtB",
    central_account: demoCentralAccounts.q7Vn3LtB,
    organization_uid: "r1Yx6ZpM",
    organization: { uid: "r1Yx6ZpM", name: "Harborview Medical" },
    name: "Harborview Center",
    code: "HCP-004",
    timezone: "Asia/Kolkata",
    address: "Howrah, West Bengal",
    email: "center@harborview.example.test",
    phone: null,
    status: "SUSPENDED",
    created_by: 2,
    created_by_user_type: "PLATFORM_ADMIN",
    created_at: "2026-10-04T09:00:00.000Z",
    updated_at: "2026-12-02T11:00:00.000Z",
  },
];

const statusOptions: { value: string; label: string }[] = [
  { value: "ALL", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "PENDING", label: "Pending" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "SUSPENDED", label: "Suspended" },
];

const statusColors: Record<CenterStatus, string> = {
  ACTIVE: "green",
  INACTIVE: "gray",
  PENDING: "yellow",
  SUSPENDED: "red",
};

function isCenterStatus(value: string | null): value is CenterStatus {
  return (
    value === "ACTIVE" ||
    value === "INACTIVE" ||
    value === "PENDING" ||
    value === "SUSPENDED"
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Group justify="space-between" align="flex-start" gap="xs">
      <Text c="dimmed" size="sm">
        {label}
      </Text>
      <Text className="max-w-[65%] break-all text-right" size="sm">
        {value}
      </Text>
    </Group>
  );
}

export default function CenterPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [selectedCenter, setSelectedCenter] = useState<Center | null>(null);

  const summary = useMemo(
    () => ({
      centers: demoCenters.length,
      active: demoCenters.filter((center) => center.status === "ACTIVE").length,
      pending: demoCenters.filter((center) => center.status === "PENDING")
        .length,
      centralAccounts: new Set(
        demoCenters.map((center) => center.central_account_uid),
      ).size,
    }),
    [],
  );

  const filteredCenters = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoCenters.filter((center) => {
      const matchesStatus =
        statusFilter === "ALL" || center.status === statusFilter;
      const matchesSearch =
        query.length === 0 ||
        [
          center.name,
          center.uid,
          center.code,
          center.central_account.name,
          center.central_account_uid,
          center.organization.name,
          center.organization_uid,
          center.email,
          center.phone,
          center.address,
        ].some((value) => (value ?? "").toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  return (
    <div className="mx-auto w-full max-w-9xl">
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total centers"
          value={summary.centers}
          icon={<IconBuilding size={20} />}
        />
        <SummaryCard
          label="Active centers"
          value={summary.active}
          icon={<IconBuilding size={20} />}
        />
        <SummaryCard
          label="Pending centers"
          value={summary.pending}
          icon={<IconEye size={20} />}
        />
        <SummaryCard
          label="Central accounts"
          value={summary.centralAccounts}
          icon={<IconUsers size={20} />}
        />
      </div>

      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" align="flex-end" mb="md">
          <div>
            <Title order={2} size="h4">
              All centers
            </Title>
            <Text c="dimmed" size="sm" mt={4}>
              {filteredCenters.length} of {demoCenters.length} demo centers
            </Text>
          </div>
          <Group align="flex-end">
            <TextInput
              label="Search"
              placeholder="Center, account, organization, or email"
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
            <Select
              label="Status"
              data={statusOptions}
              value={statusFilter}
              allowDeselect={false}
              onChange={(value) =>
                setStatusFilter(
                  value === "ALL" || isCenterStatus(value) ? value : "ALL",
                )
              }
            />
          </Group>
        </Group>

        <Table.ScrollContainer minWidth={1200}>
          <Table highlightOnHover verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Center</Table.Th>
                <Table.Th>Central account</Table.Th>
                <Table.Th>Organization</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Contact</Table.Th>
                <Table.Th>Location</Table.Th>
                <Table.Th>Created</Table.Th>
                <Table.Th>Details</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredCenters.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={8}>
                    <Text c="dimmed" ta="center" py="md">
                      No centers match these filters.
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filteredCenters.map((center) => (
                  <Table.Tr key={center.uid}>
                    <Table.Td>
                      <Text fw={600}>{center.name}</Text>
                      <Text c="dimmed" size="xs">
                        {center.uid}
                      </Text>
                      {center.code && (
                        <Text c="dimmed" size="xs">
                          Code: {center.code}
                        </Text>
                      )}
                    </Table.Td>
                    <Table.Td>
                      <Text>{center.central_account.name}</Text>
                      <Text c="dimmed" size="xs">
                        {center.central_account_uid}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text>{center.organization.name}</Text>
                      <Text c="dimmed" size="xs">
                        {center.organization_uid}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge
                        color={statusColors[center.status]}
                        variant="light"
                      >
                        {center.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{center.email}</Text>
                      <Text c="dimmed" size="xs">
                        {center.phone ?? "No phone"}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{center.address ?? "Not provided"}</Text>
                      <Text c="dimmed" size="xs">
                        {center.timezone}
                      </Text>
                    </Table.Td>
                    <Table.Td>{formatDate(center.created_at)}</Table.Td>
                    <Table.Td>
                      <Button
                        variant="subtle"
                        size="compact-sm"
                        leftSection={<IconEye size={15} />}
                        onClick={() => setSelectedCenter(center)}
                      >
                        View
                      </Button>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Card>

      <Modal
        opened={selectedCenter !== null}
        onClose={() => setSelectedCenter(null)}
        title={selectedCenter?.name}
        centered
      >
        {selectedCenter && (
          <Stack gap="sm">
            <Text c="dimmed" size="sm">
              Center and central account details
            </Text>
            <DetailRow label="Center UID" value={selectedCenter.uid} />
            <DetailRow
              label="Central account"
              value={selectedCenter.central_account.name}
            />
            <DetailRow
              label="Central account UID"
              value={selectedCenter.central_account_uid}
            />
            <DetailRow
              label="Account owner UID"
              value={
                selectedCenter.central_account.owner_user_uid ?? "Unassigned"
              }
            />
            <DetailRow
              label="Organization"
              value={selectedCenter.organization.name}
            />
            <DetailRow
              label="Organization UID"
              value={selectedCenter.organization_uid}
            />
            <Divider />
            <DetailRow label="Email" value={selectedCenter.email} />
            <DetailRow
              label="Phone"
              value={selectedCenter.phone ?? "Not provided"}
            />
            <DetailRow
              label="Address"
              value={selectedCenter.address ?? "Not provided"}
            />
            <DetailRow label="Timezone" value={selectedCenter.timezone} />
            <DetailRow label="Code" value={selectedCenter.code ?? "None"} />
            <DetailRow label="Center status" value={selectedCenter.status} />
            <DetailRow
              label="Account status"
              value={selectedCenter.central_account.status}
            />
            <DetailRow
              label="Created by"
              value={
                selectedCenter.created_by_user_type
                  ? `${selectedCenter.created_by_user_type}${
                      selectedCenter.created_by === null
                        ? ""
                        : ` #${selectedCenter.created_by}`
                    }`
                  : "Unknown"
              }
            />
            <Divider />
            <DetailRow
              label="Created"
              value={formatDate(selectedCenter.created_at)}
            />
            <DetailRow
              label="Last updated"
              value={formatDate(selectedCenter.updated_at)}
            />
          </Stack>
        )}
      </Modal>
    </div>
  );
}
