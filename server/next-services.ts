import type { INestApplication, Type } from "@nestjs/common";
// import { TasksService } from "./modules/tasks/tasks.service";

const nextServiceTokens = {
  // tasks: TasksService,
} satisfies Record<string, Type<unknown>>;

export type NextServiceRegistry = {
  [K in keyof typeof nextServiceTokens]: InstanceType<
    (typeof nextServiceTokens)[K]
  >;
};

type Runtime = typeof globalThis & {
  __nextServices?: Record<string, unknown>;
};

export function registerNextServices(app: INestApplication): void {
  const services: Record<string, unknown> = {};
  // for (const [name, token] of Object.entries(nextServiceTokens)) {
  //   services[name] = app.get(token, { strict: false });
  // }
  (globalThis as Runtime).__nextServices = services;
}

export function getNextService<K extends keyof NextServiceRegistry>(
  name: K,
): NextServiceRegistry[K] {
  const service = (globalThis as Runtime).__nextServices?.[name as string];
  if (!service) {
    throw new Error(
      `Service "${String(name)}" is not registered on globalThis.`,
    );
  }
  return service as NextServiceRegistry[K];
}
