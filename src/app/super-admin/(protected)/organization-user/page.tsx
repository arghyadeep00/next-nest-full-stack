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
import { useDebouncedValue } from "@mantine/hooks";
import { ApiError, api } from "@/lib/api/super-admin/client";
import { useEffect, useState } from "react";
import SummaryCard from "@/components/super-admin/ui/SummaryCard";
import TablePagination, {
  type PaginationMeta,
} from "@/components/super-admin/ui/TablePagination";

type UserStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "SUSPENDED";
type UserType = "OWNER" | "ADMIN" | "STAFF";
type CreatorType =
  "SYSTEM" | "PLATFORM_ADMIN" | "SUPER_ADMIN" | "ORGANIZATION_USER";
type StatusFilter = "ALL" | UserStatus;
type TypeFilter = "ALL" | UserType;

type OrganizationUser = {
  id: number;
  uid: string;
  central_account_uid: string;
  name: string;
  type: UserType;
  email: string;
  status: UserStatus;
  deleted_at: string | null;
  last_login_at: string | null;
  created_by: string | null;
  created_by_user_type: CreatorType | null;
  created_at: string;
  updated_at: string;
};

type OrganizationUserSummary = {
  users: number;
  active: number;
  pending: number;
  centralAccounts: number;
};

type OrganizationUserListResponse = {
  items: OrganizationUser[];
  meta: PaginationMeta;
  summary: OrganizationUserSummary;
};

const EMPTY_SUMMARY: OrganizationUserSummary = {
  users: 0,
  active: 0,
  pending: 0,
  centralAccounts: 0,
};

const DEFAULT_PAGE_SIZE = 10;

const statusOptions: { value: string; label: string }[] = [
  { value: "ALL", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "PENDING", label: "Pending" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "SUSPENDED", label: "Suspended" },
];

const typeOptions: { value: string; label: string }[] = [
  { value: "ALL", label: "All types" },
  { value: "OWNER", label: "Owner" },
  { value: "ADMIN", label: "Admin" },
  { value: "STAFF", label: "Staff" },
];

const statusColors: Record<UserStatus, string> = {
  ACTIVE: "green",
  INACTIVE: "gray",
  PENDING: "yellow",
  SUSPENDED: "red",
};

const typeColors: Record<UserType, string> = {
  OWNER: "blue",
  ADMIN: "indigo",
  STAFF: "gray",
};

function isUserStatus(value: string | null): value is UserStatus {
  return (
    value === "ACTIVE" ||
    value === "INACTIVE" ||
    value === "PENDING" ||
    value === "SUSPENDED"
  );
}

function isUserType(value: string | null): value is UserType {
  return value === "OWNER" || value === "ADMIN" || value === "STAFF";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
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

export default function OrganizationUserPage() {
  const [users, setUsers] = useState<OrganizationUser[]>([]);
  const [summary, setSummary] =
    useState<OrganizationUserSummary>(EMPTY_SUMMARY);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: DEFAULT_PAGE_SIZE,
    total: 0,
    totalPages: 1,
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 300);
  const [lastDebouncedSearch, setLastDebouncedSearch] =
    useState(debouncedSearch);
  const [centralAccountUid, setCentralAccountUid] = useState("");
  const [debouncedCentralAccountUid] = useDebouncedValue(
    centralAccountUid,
    300,
  );
  const [lastDebouncedCentralAccountUid, setLastDebouncedCentralAccountUid] =
    useState(debouncedCentralAccountUid);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("ALL");
  const [selectedUser, setSelectedUser] = useState<OrganizationUser | null>(
    null,
  );

  if (lastDebouncedSearch !== debouncedSearch) {
    setLastDebouncedSearch(debouncedSearch);
    setPage(1);
  }

  if (lastDebouncedCentralAccountUid !== debouncedCentralAccountUid) {
    setLastDebouncedCentralAccountUid(debouncedCentralAccountUid);
    setPage(1);
  }

  useEffect(() => {
    const controller = new AbortController();
    let keepLoading = false;

    async function loadUsers() {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      const trimmedSearch = debouncedSearch.trim();
      const trimmedCentralAccountUid = debouncedCentralAccountUid.trim();
      if (trimmedSearch) params.set("search", trimmedSearch);
      if (trimmedCentralAccountUid) {
        params.set("central_account_uid", trimmedCentralAccountUid);
      }
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (typeFilter !== "ALL") params.set("type", typeFilter);

      try {
        const response = await api.get<OrganizationUserListResponse>(
          `/admin/organization-users?${params.toString()}`,
          { signal: controller.signal },
        );
        if (
          !response.success ||
          !response.data ||
          !Array.isArray(response.data.items)
        ) {
          throw new Error(
            "The organization users API returned an invalid response.",
          );
        }

        const nextMeta = response.data.meta;
        if (nextMeta.total > 0 && page > nextMeta.totalPages) {
          keepLoading = true;
          setPage(nextMeta.totalPages);
          return;
        }

        setUsers(response.data.items);
        setMeta(nextMeta);
        setSummary(response.data.summary);
      } catch (requestError) {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof ApiError
            ? requestError.message
            : requestError instanceof Error
              ? requestError.message
              : "Unable to load organization users.",
        );
      } finally {
        if (!controller.signal.aborted && !keepLoading) setLoading(false);
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, [
    page,
    limit,
    debouncedSearch,
    debouncedCentralAccountUid,
    statusFilter,
    typeFilter,
    reloadKey,
  ]);

  const hasFilters =
    debouncedSearch.trim().length > 0 ||
    debouncedCentralAccountUid.trim().length > 0 ||
    statusFilter !== "ALL" ||
    typeFilter !== "ALL";

  return (
    <div className="mx-auto w-full max-w-9xl">
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total users"
          value={summary.users}
          icon={<IconUsers size={20} />}
        />
        <SummaryCard
          label="Active users"
          value={summary.active}
          icon={<IconUser size={20} />}
        />
        <SummaryCard
          label="Pending users"
          value={summary.pending}
          icon={<IconEye size={20} />}
        />
        <SummaryCard
          label="Central accounts"
          value={summary.centralAccounts}
          icon={<IconBuilding size={20} />}
        />
      </div>

      {error && (
        <Alert color="red" title="Unable to load organization users" mb="md">
          <Group justify="space-between" align="center">
            <Text size="sm">{error}</Text>
            <Button
              color="red"
              variant="light"
              onClick={() => setReloadKey((key) => key + 1)}
            >
              Retry
            </Button>
          </Group>
        </Alert>
      )}

      <Card withBorder radius="md" p="lg">
        <Group justify="space-between" align="flex-end" mb="md" wrap="wrap">
          <div>
            <Title order={2} size="h4">
              All organization users
            </Title>
            <Text c="dimmed" size="sm" mt={4}>
              {loading
                ? "Loading organization users..."
                : error
                  ? "Organization users unavailable"
                  : hasFilters
                    ? `${meta.total.toLocaleString()} of ${summary.users.toLocaleString()} users`
                    : `${meta.total.toLocaleString()} users`}
            </Text>
          </div>
          <Group align="flex-end" wrap="wrap">
            <TextInput
              label="Search"
              placeholder="Name, email, UID, or account UID"
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
            <TextInput
              label="Central account UID"
              placeholder="Filter by account UID"
              value={centralAccountUid}
              onChange={(event) =>
                setCentralAccountUid(event.currentTarget.value)
              }
            />
            <Select
              label="Type"
              data={typeOptions}
              value={typeFilter}
              allowDeselect={false}
              onChange={(value) => {
                setTypeFilter(
                  value === "ALL" || isUserType(value) ? value : "ALL",
                );
                setPage(1);
              }}
            />
            <Select
              label="Status"
              data={statusOptions}
              value={statusFilter}
              allowDeselect={false}
              onChange={(value) => {
                setStatusFilter(
                  value === "ALL" || isUserStatus(value) ? value : "ALL",
                );
                setPage(1);
              }}
            />
          </Group>
        </Group>

        <Table.ScrollContainer minWidth={1200}>
          <Table highlightOnHover verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>User</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Central account UID</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Last login</Table.Th>
                <Table.Th>Created</Table.Th>
                <Table.Th>Details</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                <Table.Tr>
                  <Table.Td colSpan={7}>
                    <Text c="dimmed" ta="center" py="md">
                      Loading organization users...
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : error ? (
                <Table.Tr>
                  <Table.Td colSpan={7}>
                    <Text c="red" ta="center" py="md">
                      Organization users could not be loaded.
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : users.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={7}>
                    <Text c="dimmed" ta="center" py="md">
                      {hasFilters
                        ? "No organization users match these filters."
                        : "No organization users found."}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : (
                users.map((user) => (
                  <Table.Tr key={user.uid}>
                    <Table.Td>
                      <Text fw={600}>{user.name}</Text>
                      <Text size="sm">{user.email}</Text>
                      <Text c="dimmed" size="xs">
                        {user.uid}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge color={typeColors[user.type]} variant="light">
                        {user.type}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm" className="break-all">
                        {user.central_account_uid}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Badge
                          color={statusColors[user.status]}
                          variant="light"
                        >
                          {user.status}
                        </Badge>
                        {user.deleted_at && (
                          <Badge color="red" variant="outline" size="xs">
                            Deleted
                          </Badge>
                        )}
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text
                        size="sm"
                        c={user.last_login_at ? undefined : "dimmed"}
                      >
                        {user.last_login_at
                          ? formatDateTime(user.last_login_at)
                          : "Never"}
                      </Text>
                    </Table.Td>
                    <Table.Td>{formatDate(user.created_at)}</Table.Td>
                    <Table.Td>
                      <Button
                        variant="subtle"
                        size="compact-sm"
                        leftSection={<IconEye size={15} />}
                        onClick={() => setSelectedUser(user)}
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

        <TablePagination
          page={page}
          limit={limit}
          total={meta.total}
          totalPages={meta.totalPages}
          loading={loading}
          onPageChange={setPage}
          onLimitChange={(nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          }}
        />
      </Card>

      <Modal
        opened={selectedUser !== null}
        onClose={() => setSelectedUser(null)}
        title={selectedUser?.name}
        centered
      >
        {selectedUser && (
          <Stack gap="sm">
            <Text c="dimmed" size="sm">
              Organization user details
            </Text>
            <DetailRow label="ID" value={String(selectedUser.id)} />
            <DetailRow label="User UID" value={selectedUser.uid} />
            <DetailRow label="Name" value={selectedUser.name} />
            <DetailRow label="Email" value={selectedUser.email} />
            <DetailRow
              label="Central account UID"
              value={selectedUser.central_account_uid}
            />
            <Group justify="space-between" align="center" gap="xs">
              <Text c="dimmed" size="sm">
                Type
              </Text>
              <Badge color={typeColors[selectedUser.type]} variant="light">
                {selectedUser.type}
              </Badge>
            </Group>
            <Group justify="space-between" align="center" gap="xs">
              <Text c="dimmed" size="sm">
                Status
              </Text>
              <Badge color={statusColors[selectedUser.status]} variant="light">
                {selectedUser.status}
              </Badge>
            </Group>
            <Divider />
            <DetailRow
              label="Created by user type"
              value={selectedUser.created_by_user_type ?? "Unknown"}
            />
            <DetailRow
              label="Created by"
              value={selectedUser.created_by ?? "Not recorded"}
            />
            <Divider />
            <DetailRow
              label="Last login"
              value={
                selectedUser.last_login_at
                  ? formatDateTime(selectedUser.last_login_at)
                  : "Never"
              }
            />
            <DetailRow
              label="Deleted at"
              value={
                selectedUser.deleted_at
                  ? formatDateTime(selectedUser.deleted_at)
                  : "Not deleted"
              }
            />
            <DetailRow
              label="Created at"
              value={formatDateTime(selectedUser.created_at)}
            />
            <DetailRow
              label="Last updated"
              value={formatDateTime(selectedUser.updated_at)}
            />
          </Stack>
        )}
      </Modal>
    </div>
  );
}
