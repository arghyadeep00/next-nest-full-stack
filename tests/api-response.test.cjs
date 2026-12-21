/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS test loads ts-node. */
require("reflect-metadata");
const test = require("node:test");
const assert = require("node:assert/strict");
const { BadRequestException } = require("@nestjs/common");
const {
  apiSuccess,
  apiError,
} = require("../server/common/helper/api-response");
const { ApiExceptionFilter } = require("../server/common/api-exception.filter");
const { NextController } = require("../server/modules/next/next.controller");

test("success wrapper preserves data and optional messages", () => {
  assert.deepEqual(apiSuccess({ uid: "test" }, "Created"), {
    success: true,
    message: "Created",
    data: { uid: "test" },
  });
  assert.deepEqual(apiSuccess([1, 2]), { success: true, data: [1, 2] });
  assert.deepEqual(apiSuccess(undefined, "Done"), {
    success: true,
    message: "Done",
  });
  assert.deepEqual(apiSuccess(null), { success: true, data: null });
});

test("error wrapper preserves status and validation messages", () => {
  assert.deepEqual(apiError(400, ["Invalid email"]), {
    success: false,
    statusCode: 400,
    message: ["Invalid email"],
  });
  let result;
  const response = {
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      result = body;
    },
  };
  const host = { switchToHttp: () => ({ getResponse: () => response }) };
  new ApiExceptionFilter().catch(
    new BadRequestException(["Invalid email"]),
    host,
  );
  assert.equal(response.code, 400);
  assert.deepEqual(result, {
    success: false,
    statusCode: 400,
    message: ["Invalid email"],
  });
});

test("unknown API paths use the wrapper and page paths reach Next.js", () => {
  let result;
  const response = {
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      result = body;
    },
  };
  const controller = new NextController({ handle: () => "next" });
  controller.renderNext({ path: "/api/missing" }, response);
  assert.equal(response.code, 404);
  assert.deepEqual(result, apiError(404, "API route not found"));
  assert.equal(controller.renderNext({ path: "/missing" }, response), "next");
});
