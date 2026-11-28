
const request = require("supertest");
const app = require("../app");

describe("GET / endpoint", () => {

  test("should return status code 200", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
  });

  test("should return Hello World!", async () => {
    const response = await request(app).get("/");

    expect(response.text).toBe("Hello World!");
  });

  test("should return text content type", async () => {
    const response = await request(app).get("/");

    expect(response.headers["content-type"])
      .toMatch(/text\/html/);
  });

  test("should return 404 for an unknown route", async () => {
    const response = await request(app).get("/unknown");

    expect(response.status).toBe(404);
  });

  test("should return 404 for POST /", async () => {
    const response = await request(app).post("/");

    expect(response.status).toBe(404);
  });

});
