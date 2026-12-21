"use client";

import {
  Alert,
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
  IconUser,
  IconUsers,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";

type AccountStatus = "ACTIVE" | "INACTIVE";
type CreatorType =
  "SYSTEM" | "PLATFORM_ADMIN" | "SUPER_ADMIN" | "ORGANIZATION_USER";

type CentralAccount = {
  id: number;
  uid: string;
  owner_user_uid: string | null;
  owner_user: { uid: string; name: string; email: string } | null;
  name: string;
  status: AccountStatus;
  created_by: number | null;
  created_by_user_type: CreatorType | null;
  created_at: string;
  updated_at: string;
  _count: {
    organizations: number;
    centers: number;
    users: number;
  };
};

type StatusFilter = "ALL" | AccountStatus;

const demoAccounts: CentralAccount[] = [
  {
    id: 1,
    uid: "10000000-0000-4000-8000-000000000001",
    owner_user_uid: "20000000-0000-4000-8000-000000000001",
    owner_user: {
      uid: "20000000-0000-4000-8000-000000000001",
      name: "Jordan Rivera",
      email: "jordan.rivera@example.test",
    },
    name: "Wellness Group",
    status: "ACTIVE",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-12-12T10:00:00.000Z",
    updated_at: "2026-12-15T13:30:00.000Z",
    _count: { organizations: 3, centers: 8, users: 21 },
  },
  {
    id: 2,
    uid: "10000000-0000-4000-8000-000000000002",
    owner_user_uid: "20000000-0000-4000-8000-000000000002",
    owner_user: {
      uid: "20000000-0000-4000-8000-000000000002",
      name: "Morgan Ellis",
      email: "morgan.ellis@example.test",
    },
    name: "Northstar Health Network",
    status: "ACTIVE",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-11-28T15:20:00.000Z",
    updated_at: "2026-12-10T09:15:00.000Z",
    _count: { organizations: 2, centers: 5, users: 13 },
  },
  {
    id: 3,
    uid: "10000000-0000-4000-8000-000000000003",
    owner_user_uid: null,
    owner_user: null,
    name: "Harborview Care Partners",
    status: "INACTIVE",
    created_by: 2,
    created_by_user_type: "PLATFORM_ADMIN",
    created_at: "2026-10-04T08:45:00.000Z",
    updated_at: "2026-12-02T11:00:00.000Z",
    _count: { organizations: 1, centers: 2, users: 4 },
  },
  {
    id: 4,
    uid: "10000000-0000-4000-8000-000000000004",
    owner_user_uid: "20000000-0000-4000-8000-000000000004",
    owner_user: {
      uid: "20000000-0000-4000-8000-000000000004",
      name: "Casey Bennett",
      email: "casey.bennett@example.test",
    },
    name: "Pinecrest Medical",
    status: "ACTIVE",
    created_by: 1,
    created_by_user_type: "SUPER_ADMIN",
    created_at: "2026-09-16T12:10:00.000Z",
    updated_at: "2026-11-30T16:40:00.000Z",
    _count: { organizations: 5, centers: 11, users: 32 },
  },
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(new Date(value));
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <Card withBorder radius="md" p="md">
      <Group justify="space-between" align="flex-start">
        <div>
          <Text c="dimmed" size="sm">
            {label}
          </Text>
          <Text fw={700} size="xl" mt={4}>
            {value.toLocaleString()}
          </Text>
        </div>
        <div className="rounded-md bg-surface-muted p-2 text-primary">
          {icon}
        </div>
      </Group>
    </Card>
  );
}

export default function CentralAccountPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [selectedAccount, setSelectedAccount] = useState<CentralAccount | null>(
    null,
  );

  const summary = useMemo(
    () => ({
      accounts: demoAccounts.length,
      active: demoAccounts.filter((account) => account.status === "ACTIVE")
        .length,
      organizations: demoAccounts.reduce(
        (total, account) => total + account._count.organizations,
        0,
      ),
      users: demoAccounts.reduce(
        (total, account) => total + account._count.users,
        0,
      ),
    }),
    [],
  );

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoAccounts.filter((account) => {
      const matchesStatus =
        statusFilter === "ALL" || account.status === statusFilter;
      const matchesSearch =
        query.length === 0 ||
        [
          account.name,
          account.uid,
          account.owner_user?.name,
          account.owner_user?.email,
        ]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <Group justify="space-between" align="flex-start" mb="lg">
        <div>
          <Title order={1} className="text-2xl! text-primary!">
            Central Accounts
          </Title>
          <Text c="dimmed" mt={4}>
            Review customer accounts, owners, and linked organizations.
          </Text>
        </div>
        <Badge size="lg" variant="light" color="blue">
          Demo data
        </Badge>
      </Group>

      <Alert color="blue" title="Sample data only" mb="lg">
        These example accounts are held in the page and are not saved to the
        database.
      </Alert>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Central accounts"
          value={summary.accounts}
          icon={<IconBuilding size={20} />}
        />
        <SummaryCard
          label="Active accounts"
          value={summary.active}
          icon={<IconBuilding size={20} />}
        />
        <SummaryCard
          label="Linked organizations"
          value={summary.organizations}
          icon={<IconUsers size={20} />}
        />
        <SummaryCard
          label="Linked users"
          value={summary.users}
          icon={<IconUser size={20} />}
        />
      </div>

      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" align="flex-end" mb="md">
          <div>
            <Title order={2} size="h4">
              All central accounts
            </Title>
            <Text c="dimmed" size="sm" mt={4}>
              {filteredAccounts.length} of {demoAccounts.length} accounts
            </Text>
          </div>
          <Group align="flex-end">
            <TextInput
              label="Search"
              placeholder="Name, UID, or owner"
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
            <Select
              label="Status"
              data={[
                { value: "ALL", label: "All statuses" },
                { value: "ACTIVE", label: "Active" },
                { value: "INACTIVE", label: "Inactive" },
              ]}
              value={statusFilter}
              allowDeselect={false}
              onChange={(value) =>
                setStatusFilter(
                  value === "ACTIVE" || value === "INACTIVE" ? value : "ALL",
                )
              }
            />
          </Group>
        </Group>

        <Table.ScrollContainer minWidth={900}>
          <Table highlightOnHover verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Account</Table.Th>
                <Table.Th>Owner</Table.Th>
                <Table.Th>Organizations</Table.Th>
                <Table.Th>Centers</Table.Th>
                <Table.Th>Users</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Created</Table.Th>
                <Table.Th>Details</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredAccounts.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={8}>
                    <Text c="dimmed" ta="center" py="md">
                      No central accounts match these filters.
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filteredAccounts.map((account) => (
                  <Table.Tr key={account.uid}>
                    <Table.Td>
                      <Text fw={600}>{account.name}</Text>
                      <Text c="dimmed" size="xs">
                        {account.uid}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      {account.owner_user ? (
                        <>
                          <Text>{account.owner_user.name}</Text>
                          <Text c="dimmed" size="xs">
                            {account.owner_user.email}
                          </Text>
                        </>
                      ) : (
                        <Text c="dimmed">Unassigned</Text>
                      )}
                    </Table.Td>
                    <Table.Td>
                      {account._count.organizations.toLocaleString()}
                    </Table.Td>
                    <Table.Td>
                      {account._count.centers.toLocaleString()}
                    </Table.Td>
                    <Table.Td>{account._count.users.toLocaleString()}</Table.Td>
                    <Table.Td>
                      <Badge
                        color={account.status === "ACTIVE" ? "green" : "gray"}
                        variant="light"
                      >
                        {account.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>{formatDate(account.created_at)}</Table.Td>
                    <Table.Td>
                      <Button
                        variant="subtle"
                        size="compact-sm"
                        leftSection={<IconEye size={15} />}
                        onClick={() => setSelectedAccount(account)}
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
        opened={selectedAccount !== null}
        onClose={() => setSelectedAccount(null)}
        title={selectedAccount?.name}
        centered
      >
        {selectedAccount && (
          <Stack gap="sm">
            <Text c="dimmed" size="sm">
              Central account details
            </Text>
            <Group justify="space-between" gap="xs">
              <Text c="dimmed">UID</Text>
              <Text size="sm">{selectedAccount.uid}</Text>
            </Group>
            <Group justify="space-between" gap="xs">
              <Text c="dimmed">Owner user UID</Text>
              <Text size="sm">
                {selectedAccount.owner_user_uid ?? "Not assigned"}
              </Text>
            </Group>
            <Group justify="space-between" gap="xs">
              <Text c="dimmed">Created by</Text>
              <Text size="sm">
                {selectedAccount.created_by_user_type ?? "Unknown"}
                {selectedAccount.created_by === null
                  ? ""
                  : ` #${selectedAccount.created_by}`}
              </Text>
            </Group>
            <Divider />
            <Group justify="space-between" gap="xs">
              <Text c="dimmed">Created</Text>
              <Text size="sm">{formatDate(selectedAccount.created_at)}</Text>
            </Group>
            <Group justify="space-between" gap="xs">
              <Text c="dimmed">Last updated</Text>
              <Text size="sm">{formatDate(selectedAccount.updated_at)}</Text>
            </Group>
          </Stack>
        )}
      </Modal>
    </div>
  );
}
